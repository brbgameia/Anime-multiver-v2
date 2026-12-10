"""Local-only static game host and restricted ComfyUI API bridge. Python 3, stdlib only."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import webbrowser, threading, json, re, argparse, os
from urllib.parse import parse_qs
REMOTE_HOST=None
REMOTE_LOGIN=None
ROOT=Path(__file__).resolve().parent
GAME=ROOT/'index.html'
ORIGIN='http://127.0.0.1:8765'
class Handler(BaseHTTPRequestHandler):
    def send_data(self,code,body,typ='application/json'):
        self.send_response(code); self.send_header('Content-Type',typ);self.send_header('Content-Length',str(len(body)));self.send_header('Cache-Control','no-store');self.send_header('X-Content-Type-Options','nosniff');self.end_headers();self.wfile.write(body)
    def err(self,status,msg):self.send_data(status,json.dumps({'error':msg}).encode())
    def allowed(self):
        host=self.headers.get('Host','').lower()
        origin=self.headers.get('Origin')
        local_hosts={'127.0.0.1:8765','localhost:8765'}
        forwarded=self.headers.get('X-Forwarded-Host','').lower()
        # Serve is bound to loopback; its authenticated identity header cannot be supplied by a remote browser.
        # Do not accept anonymous requests forwarded through Funnel or another reverse proxy.
        remote=bool(forwarded or host not in local_hosts or self.headers.get('X-Forwarded-Proto') or self.headers.get('Tailscale-User-Login'))
        if remote:
            if not REMOTE_HOST or not REMOTE_LOGIN:return False
            if host not in (REMOTE_HOST,REMOTE_HOST+':443',*local_hosts):return False
            if forwarded and forwarded not in (REMOTE_HOST,REMOTE_HOST+':443'):return False
            if host in local_hosts and not forwarded:return False
            if self.headers.get('Tailscale-User-Login','').casefold()!=REMOTE_LOGIN.casefold():return False
            if origin not in (None,'https://'+REMOTE_HOST):return False
        elif origin not in (None,ORIGIN,'http://localhost:8765'):return False
        return self.headers.get('Sec-Fetch-Site','none') in ('none','same-origin')
    def proxy(self,method,path):
        if not self.allowed():return self.err(403,'Somente acesso local.')
        url=urlsplit(path);route=url.path
        allowed=method=='GET' and (route in ('/object_info/CheckpointLoaderSimple','/object_info/UNETLoader','/object_info/CLIPLoader','/object_info/VAELoader','/object_info/TextEncodeQwenImageEditPlus','/object_info/LoraLoaderModelOnly','/object_info/ModelSamplingAuraFlow','/object_info/ReferenceLatent','/object_info/EmptyFlux2LatentImage','/object_info/Flux2Scheduler','/object_info/SamplerCustomAdvanced','/object_info/CFGGuider','/view') or re.fullmatch(r'/history/[A-Za-z0-9-]+',route)) or method=='POST' and route in ('/prompt','/upload/image')
        if not allowed:return self.err(404,'Rota indisponível.')
        if route=='/view':
            q=parse_qs(url.query);filename=q.get('filename',[''])[0]
            if not re.fullmatch(r'AnimeMultiverse(?:12|13|20|22)_\d+_?\.png',filename) or q.get('subfolder',[''])[0] or q.get('type',['output'])[0]!='output':return self.err(403,'Imagem fora da biblioteca do jogo.')
        data=None
        if method=='POST':
            try:
                size=int(self.headers.get('Content-Length','0'))
                if route=='/upload/image':
                    if not 0<size<=8*1024*1024:return self.err(413,'Referência muito grande.')
                    if not self.headers.get('Content-Type','').startswith('multipart/form-data;'):return self.err(400,'Formato de upload inválido.')
                    data=self.rfile.read(size)
                    if not re.search(rb'filename="am13-reference-\d+\.png"',data) or b'\x89PNG\r\n\x1a\n' not in data:return self.err(400,'Referência PNG inválida.')
                else:
                    if not 0<size<=150000:return self.err(413,'Pedido demasiado grande.')
                    data=self.rfile.read(size);j=json.loads(data);nodes=j['prompt'];allowed_nodes={'CheckpointLoaderSimple','EmptyLatentImage','CLIPTextEncode','KSampler','VAEDecode','SaveImage','LoadImage','VAEEncode','UNETLoader','CLIPLoader','VAELoader','TextEncodeQwenImageEditPlus','LoraLoaderModelOnly','ModelSamplingAuraFlow','ReferenceLatent','EmptyFlux2LatentImage','Flux2Scheduler','SamplerCustomAdvanced','CFGGuider','ConditioningZeroOut','RandomNoise','KSamplerSelect'}
                    if not isinstance(nodes,dict) or len(nodes)>24 or any(x.get('class_type') not in allowed_nodes for x in nodes.values()):return self.err(400,'Fluxo não permitido.')
                    for x in nodes.values():
                        if x.get('class_type')=='LoadImage' and not re.fullmatch(r'am13-reference-\d+(?: \(\d+\))?\.png',x.get('inputs',{}).get('image','')):return self.err(400,'Referência não permitida.')
                        if x.get('class_type')=='SaveImage' and x.get('inputs',{}).get('filename_prefix') not in ('AnimeMultiverse12','AnimeMultiverse13','AnimeMultiverse20','AnimeMultiverse22'):return self.err(400,'Destino não permitido.')
            except (ValueError,KeyError,TypeError,AttributeError):return self.err(400,'Fluxo inválido.')
        try:
            req=Request('http://127.0.0.1:8188'+path,data=data,method=method,headers={'Content-Type':self.headers.get('Content-Type','application/json')} if data else {})
            with urlopen(req,timeout=20) as r:
                body=r.read(25*1024*1024+1)
                if len(body)>25*1024*1024:return self.err(413,'Imagem demasiado grande.')
                self.send_data(r.status,body,r.headers.get_content_type())
        except HTTPError as e:self.send_data(e.code,e.read(2048),'application/json')
        except (URLError,TimeoutError,OSError):self.err(503,'ComfyUI indisponível em 127.0.0.1:8188.')
    def do_GET(self):
        if not self.allowed():return self.err(403,'Somente acesso local.')
        if self.path=='/am-status':
            try:
                with urlopen('http://127.0.0.1:8188/system_stats',timeout=3) as resp: comfy=resp.status==200
            except (URLError,TimeoutError,OSError):comfy=False
            return self.send_data(200,json.dumps({'version':23,'comfy':comfy}).encode())
        if self.path in ('/','/index.html'):
            if not GAME.exists():return self.err(404,'HTML não encontrado na mesma pasta.')
            return self.send_data(200,GAME.read_bytes(),'text/html; charset=utf-8')
        if self.path in ('/artes-itens-lote18.js','/visual-integrado.js','/visual-sistema.js','/visual-universal.js','/criacao-livre-v23.js','/manifest.webmanifest','/sw.js','/icon-192.png','/icon-512.png'):
            file=ROOT/self.path[1:];mime={'.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png'}
            return self.send_data(200,file.read_bytes(),mime[file.suffix]) if file.exists() else self.err(404,'Arquivo ausente.')
        if self.path.startswith('/comfy/'):return self.proxy('GET',self.path[6:])
        self.err(404,'Rota indisponível.')
    def do_POST(self):
        if self.path in ('/comfy/prompt','/comfy/upload/image'):return self.proxy('POST',self.path[6:])
        self.err(404,'Rota indisponível.')
if __name__=='__main__':
    parser=argparse.ArgumentParser(description='Anime Multiverse V23 - servidor privado')
    parser.add_argument('--host',default=os.getenv('AM_REMOTE_HOST',''),help='Nome HTTPS exato do Tailscale Serve, sem https://')
    parser.add_argument('--login',default=os.getenv('AM_REMOTE_LOGIN',''),help='Login exato da conta pessoal do Tailscale')
    parser.add_argument('--no-browser',action='store_true')
    args=parser.parse_args()
    REMOTE_HOST=args.host.strip().lower().rstrip('.') or None
    REMOTE_LOGIN=args.login.strip() or None
    if bool(REMOTE_HOST)!=bool(REMOTE_LOGIN):parser.error('Informe --host e --login juntos para acesso remoto privado.')
    if REMOTE_HOST and not re.fullmatch(r'[a-z0-9-]+(?:\.[a-z0-9-]+)+\.ts\.net',REMOTE_HOST):parser.error('Use o hostname exato do Tailscale Serve, terminado em .ts.net.')
    print('Anime Multiverse — servidor local: '+ORIGIN)
    if REMOTE_HOST:print('Celular: https://'+REMOTE_HOST+' (Tailscale Serve privado, nunca Funnel)')
    print('Mantenha esta janela aberta. Ctrl+C encerra. O ComfyUI é opcional.')
    server=ThreadingHTTPServer(('127.0.0.1',8765),Handler)
    if not args.no_browser:threading.Timer(.5,lambda:webbrowser.open(ORIGIN)).start()
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:server.server_close()
