# Test server for the browser tests.
# Serves the game from the project folder, but:
#  - config.js is replaced by empty keys, so the game runs as a guest (no login screen, no Supabase calls)
#  - sw.js is not served, so the offline cache never gets in the way of a test
# Usage: python3 serve.py <port>
import http.server, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5599
EMPTY_CONFIG = b'const SUPABASE_URL = "";\nconst SUPABASE_ANON_KEY = "";\n'


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/config.js":
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript")
            self.send_header("Content-Length", str(len(EMPTY_CONFIG)))
            self.end_headers()
            self.wfile.write(EMPTY_CONFIG)
            return
        if path == "/sw.js":
            self.send_error(404)
            return
        return super().do_GET()


http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
