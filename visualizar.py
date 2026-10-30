"""Previa local da compilacao, sem dependencias. Abra http://127.0.0.1:8000."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

DIST = Path(__file__).resolve().parent / 'dist'

class SPA(SimpleHTTPRequestHandler):
    def do_GET(self):
        caminho = urlparse(self.path).path
        if caminho in ('/app', '/ajuda', '/entrar'):
            self.path = '/index.html'
        super().do_GET()

if __name__ == '__main__':
    if not (DIST / 'index.html').exists():
        raise SystemExit('Compilacao ausente. Execute npm ci e npm run build primeiro.')
    servidor = ThreadingHTTPServer(('127.0.0.1', 8000), partial(SPA, directory=str(DIST)))
    print('JOVI SmartLens: http://127.0.0.1:8000 | Ctrl+C encerra')
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        servidor.server_close()
