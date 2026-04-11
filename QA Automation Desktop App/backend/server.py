from __future__ import annotations

import base64
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, quote, urlparse
from urllib.request import Request, urlopen


ROOT_DIR = Path(__file__).resolve().parent
ENV_FILE = ROOT_DIR / '.env'
API_URL = 'https://api-cloud.browserstack.com/app-automate/builds.json'


def load_env_file() -> None:
    if not ENV_FILE.exists():
        return

    for raw_line in ENV_FILE.read_text(encoding='utf-8').splitlines():
        line = raw_line.strip()
        if not line or line.startswith('#') or '=' not in line:
            continue

        key, value = line.split('=', 1)
        os.environ[key.strip()] = value.strip()


def get_auth_header() -> str:
    username = os.getenv('BS_USERNAME', os.getenv('BROWSERSTACK_USERNAME', '')).strip()
    password = os.getenv('BS_PASSWORD', os.getenv('BROWSERSTACK_ACCESS_KEY', '')).strip()

    if not username or not password:
        raise RuntimeError('Missing BS_USERNAME or BS_PASSWORD in backend/.env')

    token = base64.b64encode(f'{username}:{password}'.encode('utf-8')).decode('ascii')
    return f'Basic {token}'


class BrowserStackProxyHandler(BaseHTTPRequestHandler):
    def _send_json(self, status_code: int, payload: object) -> None:
        body = json.dumps(payload).encode('utf-8')
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:  # noqa: N802
        self.send_response(204)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()

    def do_GET(self) -> None:  # noqa: N802
        parsed_url = urlparse(self.path)

        if parsed_url.path not in {'/api/browserstack/builds', '/api/browserstack/builds.json', '/api/builds'}:
            self._send_json(404, {'error': 'Not found'})
            return

        try:
            load_env_file()
            query_parameters = parse_qs(parsed_url.query)
            limit = query_parameters.get('limit', ['5'])[0]
            upstream_url = f'{API_URL}?limit={quote(limit)}'
            request = Request(
                upstream_url,
                headers={
                    'Authorization': get_auth_header(),
                    'Accept': 'application/json',
                },
            )

            with urlopen(request, timeout=30) as response:
                raw_body = response.read().decode('utf-8', errors='replace')
                upstream_payload = json.loads(raw_body)
                if isinstance(upstream_payload, dict):
                    items = upstream_payload.get('builds') or upstream_payload.get('data') or upstream_payload.get('results') or []
                else:
                    items = upstream_payload

                formatted_test_sets = []
                for item in items if isinstance(items, list) else []:
                    build = item.get('automation_build') if isinstance(item, dict) else None
                    if isinstance(item, dict) and build is None:
                        build = item

                    if not isinstance(build, dict):
                        continue

                    build_name = str(build.get('name', 'Sin nombre'))
                    duration = build.get('duration')
                    platform_name = build_name.lower()

                    formatted_test_sets.append(
                        {
                            'id': str(build.get('hashed_id') or build.get('id') or build_name),
                            'buildName': build_name,
                            'executedAt': f"{duration} seg" if duration is not None else 'N/A',
                            'date': build.get('created_at') or 'Reciente',
                            'platform': 'Android' if 'android' in platform_name else 'iOS' if 'ios' in platform_name else 'Unknown',
                            'totalTests': 0,
                            'passedTests': 0,
                            'failedTests': 0,
                            'tests': [],
                        }
                    )

                body = json.dumps(formatted_test_sets).encode('utf-8')
                self.send_response(200)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.send_header('Content-Length', str(len(body)))
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
                self.end_headers()
                self.wfile.write(body)
        except HTTPError as error:
            error_body = error.read().decode('utf-8', errors='replace')
            try:
                payload = json.loads(error_body)
            except json.JSONDecodeError:
                payload = {'error': error_body or error.reason}

            self._send_json(error.code, payload)
        except URLError as error:
            self._send_json(502, {'error': f'Failed to reach BrowserStack: {error.reason}'})
        except Exception as error:  # pragma: no cover - defensive guard for runtime issues
            self._send_json(500, {'error': str(error)})

    def log_message(self, format: str, *args) -> None:  # noqa: A003
        return


def main() -> None:
    load_env_file()
    server = ThreadingHTTPServer(('127.0.0.1', 8000), BrowserStackProxyHandler)
    print('BrowserStack proxy listening on http://127.0.0.1:8000')
    server.serve_forever()


if __name__ == '__main__':
    main()