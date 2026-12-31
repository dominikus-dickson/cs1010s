"""Server kecil buat app CS1010S. Cuma bisa dibuka dari laptop ini. Progres disimpan di progres.json."""
import ctypes
import json
import os
import subprocess
import sys
import urllib.request
import webbrowser
import winreg
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
SAVE = Path(os.environ.get('CS1010S_SAVE') or HERE / 'progres.json')
PORT = int(os.environ.get('CS1010S_PORT') or 8710)
URL = f'http://localhost:{PORT}/'
HOSTS = {f'localhost:{PORT}', f'127.0.0.1:{PORT}'}


class App(SimpleHTTPRequestHandler):
    # ditulis eksplisit karena registry Windows kadang salah nyebut tipe .js
    extensions_map = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
                      '.css': 'text/css; charset=utf-8', '.wasm': 'application/wasm', '.json': 'application/json', '.png': 'image/png', '.py': 'text/plain; charset=utf-8',
                      '': 'application/octet-stream'}

    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(HERE / 'app'), **k)

    def log_message(self, *a):
        pass

    def end_headers(self):
        # folder Pyodide pakai nomor versi, jadi aman disimpan lama. sisanya selalu dicek ulang
        self.send_header('Cache-Control', 'max-age=31536000, immutable' if self.path.startswith('/pyodide-') else 'no-cache')
        self.send_header('X-Content-Type-Options', 'nosniff')
        super().end_headers()

    def mine(self):
        ok = self.headers.get('Host') in HOSTS and self.headers.get('Origin') in (None, *('http://' + h for h in HOSTS))
        if not ok:
            self.send_error(403)
        return ok

    def reply(self, body):
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if not self.mine():
            return
        if self.path == '/api/ping':
            self.reply(b'{"app":"cs1010s"}')
        elif self.path == '/api/progress':
            self.reply(SAVE.read_bytes() if SAVE.exists() else b'null')
        else:
            super().do_GET()

    def do_PUT(self):
        if not self.mine():
            return
        size = int(self.headers.get('Content-Length') or 0)
        if self.path != '/api/progress' or not 0 < size < 2_000_000:
            return self.send_error(400)
        body = self.rfile.read(size)
        try:
            if not isinstance(json.loads(body), dict):
                raise ValueError
        except ValueError:
            return self.send_error(400)
        tmp = SAVE.with_suffix('.tmp')
        tmp.write_bytes(body)
        os.replace(tmp, SAVE)
        self.reply(b'{"ok":true}')


class Server(ThreadingHTTPServer):
    allow_reuse_address = False
    # browser minta belasan file sekaligus. bawaannya cuma 5 antrean, sisanya ditolak dan app bisa kebuka kosong
    request_queue_size = 128
    daemon_threads = True


def running():
    try:
        with urllib.request.urlopen(URL + 'api/ping', timeout=2) as r:
            return b'cs1010s' in r.read()
    except OSError:
        return False


def window():
    """Buka app di jendela sendiri, tanpa tab dan kotak alamat. Kalau Chrome dan Edge gak ada, pakai browser biasa."""
    for exe in ('chrome.exe', 'msedge.exe'):
        for root in (winreg.HKEY_CURRENT_USER, winreg.HKEY_LOCAL_MACHINE):
            try:
                path = winreg.QueryValue(root, 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\' + exe)
                subprocess.Popen([path.strip('"'), '--app=' + URL])
                return
            except OSError:
                pass
    webbrowser.open(URL)


if __name__ == '__main__':
    show = '--diam' not in sys.argv
    try:
        srv = Server(('127.0.0.1', PORT), App)
    except OSError:
        if not running():
            if show:
                ctypes.windll.user32.MessageBoxW(0, f'Port {PORT} lagi dipakai program lain.', 'CS1010S', 0x10)
            sys.exit(1)
        if show:
            window()
        sys.exit(0)
    if show:
        window()
    srv.serve_forever()
