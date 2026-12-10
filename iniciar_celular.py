import subprocess,sys
from pathlib import Path
from urllib.parse import urlsplit
print('Antes: instale Tailscale no PC e iPhone, entre na mesma conta e execute tailscale serve 8765 no terminal administrador.')
url=input('Cole o endereco HTTPS fornecido pelo Tailscale Serve: ').strip()
host=urlsplit(url if '://' in url else 'https://'+url).hostname or ''
login=input('Login exato da sua conta Tailscale (normalmente o email): ').strip()
if not host.endswith('.ts.net') or not login:raise SystemExit('Endereco ou login invalido.')
subprocess.run([sys.executable,str(Path(__file__).resolve().parent/'iniciar_anime_multiverse.py'),'--host',host,'--login',login,'--no-browser'],check=True)
