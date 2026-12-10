"""Run a real local FLUX.2 Klein free-character inference.
No mock or cloud service. Requires ComfyUI with installed models on port 8188.
"""
import json, secrets, time, urllib.request, urllib.parse, urllib.error
from pathlib import Path
ROOT=Path(__file__).resolve().parent
URL='http://127.0.0.1:8188'
def request(path, body=None, content_type='application/json', raw=False):
    req=urllib.request.Request(URL+path,data=body,headers={'Content-Type':content_type} if body is not None else {})
    try:
        with urllib.request.urlopen(req,timeout=30) as r:
            data=r.read()
            return data if raw else json.loads(data)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'ComfyUI HTTP {e.code}: {e.read(3000).decode(errors="replace")}') from e

def choose(node, field, target):
    values=request('/object_info/'+node)[node]['input']['required'][field][0]
    found=next((v for v in values if v.replace('\\','/').split('/')[-1].lower()==target.lower()),None)
    if not found:raise RuntimeError('Arquivo ausente: '+target)
    return found

def upload(data):
    boundary='AM21'+secrets.token_hex(16);name='am13-reference-'+str(secrets.randbits(32))+'.png'
    body=(f'--{boundary}\r\nContent-Disposition: form-data; name="image"; filename="{name}"\r\nContent-Type: image/png\r\n\r\n').encode()+data+(f'\r\n--{boundary}\r\nContent-Disposition: form-data; name="type"\r\n\r\ninput\r\n--{boundary}--\r\n').encode()
    return request('/upload/image',body,'multipart/form-data; boundary='+boundary)['name']

def graph(models,prompt,ref=None,item=None):
    def n(t,**kw):return {'class_type':t,'inputs':kw}
    unet,clip,vae=models
    g={'1':n('UNETLoader',unet_name=unet,weight_dtype='default'),'2':n('CLIPLoader',clip_name=clip,type='flux2',device='default'),'3':n('VAELoader',vae_name=vae),'6':n('CLIPTextEncode',clip=['2',0],text=prompt),'7':n('ConditioningZeroOut',conditioning=['6',0]),'9':n('SaveImage',filename_prefix='AnimeMultiverse22',images=['19',0]),'11':n('EmptyFlux2LatentImage',width=768,height=768,batch_size=1),'12':n('Flux2Scheduler',width=768,height=768,steps=4),'13':n('RandomNoise',noise_seed=secrets.randbits(32)),'14':n('KSamplerSelect',sampler_name='euler'),'15':n('CFGGuider',model=['1',0],positive=['6',0],negative=['7',0],cfg=1),'16':n('SamplerCustomAdvanced',noise=['13',0],guider=['15',0],sampler=['14',0],sigmas=['12',0],latent_image=['11',0]),'19':n('VAEDecode',samples=['16',0],vae=['3',0])}
    for im,ids in ((ref,('4','5','8','10')),(item,('17','18','20','21'))):
        if not im:continue
        load,encode,pos,neg=ids;g[load]=n('LoadImage',image=im);g[encode]=n('VAEEncode',pixels=[load,0],vae=['3',0]);g[pos]=n('ReferenceLatent',conditioning=g['15']['inputs']['positive'],latent=[encode,0]);g[neg]=n('ReferenceLatent',conditioning=g['15']['inputs']['negative'],latent=[encode,0]);g['15']['inputs']['positive']=[pos,0];g['15']['inputs']['negative']=[neg,0]
    return g

def run(g,out):
    j=request('/prompt',json.dumps({'prompt':g}).encode());pid=j['prompt_id'];print('Pedido real:',pid,flush=True)
    start=time.monotonic()
    while time.monotonic()-start<3600:
        t=request('/history/'+urllib.parse.quote(pid,safe='')).get(pid)
        if t:
            if t.get('status',{}).get('status_str')=='error':raise RuntimeError(json.dumps(t.get('status'),ensure_ascii=False)[:5000])
            imgs=t.get('outputs',{}).get('9',{}).get('images',[])
            if imgs:
                im=imgs[0];q=urllib.parse.urlencode({'filename':im['filename'],'subfolder':im.get('subfolder',''),'type':im.get('type','output')});data=request('/view?'+q,raw=True)
                if not data.startswith(b'\x89PNG\r\n\x1a\n'):raise RuntimeError('Retorno não é PNG')
                out.write_bytes(data);print('Imagem real salva:',out,flush=True);return data
        time.sleep(3)
    raise RuntimeError('Limite de espera. Confira a fila do ComfyUI; não reenvie automaticamente.')

if __name__=='__main__':
    try:
        print('Teste REAL local. Inicie o ComfyUI antes. Sem API externa.')
        print('Dispositivos:',json.dumps(request('/system_stats').get('devices',[]),ensure_ascii=False))
        models=(choose('UNETLoader','unet_name','flux-2-klein-4b-fp8.safetensors'),choose('CLIPLoader','clip_name','qwen_3_4b.safetensors'),choose('VAELoader','vae_name','flux2-vae.safetensors'))
        out=ROOT/'Resultados_IA_Real';out.mkdir(exist_ok=True)
        print('Gerando personagem livre de anatomia incomum...',flush=True)
        run(graph(models,'One original fictional anime RPG sprite, a stone creature with exactly four arms: two attached to the shoulders and two attached to the abdomen, lower arms ending in fantasy stone blades instead of hands. Three eyes, no legs, floating body, pink stone material, no school uniform, no conventional human proportions. Entire creature visible, cel shading, plain pure green #00FF00 background, no text, no other subjects.'),out/'01_personagem_livre.png')
        print('Confira manualmente se todos os detalhes foram respeitados. A inferencia nao valida a anatomia automaticamente.')
    except Exception as e:
        print('Falha no teste real:',e)
        raise SystemExit(1)
