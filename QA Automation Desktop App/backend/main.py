from __future__ import annotations

import base64
import json
import os
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware


ROOT_DIR = Path(__file__).resolve().parent
ENV_FILE = ROOT_DIR / '.env'
API_URL = 'https://api-cloud.browserstack.com/app-automate/builds.json'
API_URL_BY_PROJECT = 'https://api-automation.browserstack.com/ext/v1/projects'
API_URL_BUILD_DETAILS = 'https://api-automation.browserstack.com/ext/v1/builds'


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
        raise HTTPException(status_code=500, detail='Missing BrowserStack credentials in backend/.env')

    token = base64.b64encode(f'{username}:{password}'.encode('utf-8')).decode('ascii')
    return f'Basic {token}'


def normalize_builds(payload: Any) -> list[dict[str, Any]]:
    if isinstance(payload, dict):
        items = payload.get('builds') or payload.get('data') or payload.get('results') or []
    else:
        items = payload

    formatted_test_sets: list[dict[str, Any]] = []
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
                'executedAt': f'{duration} seg' if duration is not None else 'N/A',
                'date': build.get('created_at') or 'Reciente',
                'platform': 'Android' if 'android' in platform_name else 'iOS' if 'ios' in platform_name else 'Unknown',
                'totalTests': 0,
                'passedTests': 0,
                'failedTests': 0,
                'tests': [],
            }
        )

    return formatted_test_sets


load_env_file()

app = FastAPI(title='QACrafter Backend API', version='1.0.0')

origins = os.getenv('ALLOWED_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173')
allowed_origins = [origin.strip() for origin in origins.split(',') if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


@app.get('/api/health')
def health() -> dict[str, str]:
    return {'status': 'ok'}


# Endpoint to fetch recent ALL builds from BrowserStack App Automate
@app.get('/api/builds')
def get_builds(limit: int = Query(default=5, ge=1, le=50)) -> list[dict[str, Any]]:
    upstream_url = f'{API_URL}?limit={quote(str(limit))}'
    request = Request(
        upstream_url,
        headers={
            'Authorization': get_auth_header(),
            'Accept': 'application/json',
        },
    )

    try:
        with urlopen(request, timeout=30) as response:
            raw_body = response.read().decode('utf-8', errors='replace')
            payload = json.loads(raw_body)
            return normalize_builds(payload)
    except HTTPError as error:
        error_body = error.read().decode('utf-8', errors='replace')
        try:
            payload = json.loads(error_body)
        except json.JSONDecodeError:
            payload = {'error': error_body or error.reason}

        raise HTTPException(status_code=error.code, detail=payload) from error
    except URLError as error:
        raise HTTPException(status_code=502, detail=f'Failed to reach BrowserStack: {error.reason}') from error


@app.get('/api/projects/{project_id}/builds')
def get_project_builds(
    project_id: str,
    limit: int = Query(default=100, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
) -> dict[str, Any]:
    """Fetch builds for a specific BrowserStack project via the new Automation API. Returns full project data without transformation."""
    upstream_url = f'{API_URL_BY_PROJECT}/{quote(project_id)}/builds?limit={quote(str(limit))}&offset={quote(str(offset))}'
    request = Request(
        upstream_url,
        headers={
            'Authorization': get_auth_header(),
            'Accept': 'application/json',
        },
    )

    try:
        with urlopen(request, timeout=30) as response:
            raw_body = response.read().decode('utf-8', errors='replace')
            payload = json.loads(raw_body)
            return payload
    except HTTPError as error:
        error_body = error.read().decode('utf-8', errors='replace')
        try:
            payload = json.loads(error_body)
        except json.JSONDecodeError:
            payload = {'error': error_body or error.reason}

        raise HTTPException(status_code=error.code, detail=payload) from error
    except URLError as error:
        raise HTTPException(status_code=502, detail=f'Failed to reach BrowserStack: {error.reason}') from error


@app.get('/api/builds/{build_id}/details')
def get_build_details(build_id: str) -> dict[str, Any]:
    """Fetch test runs for a specific build via the new Automation API."""
    upstream_url = f'{API_URL_BUILD_DETAILS}/{quote(build_id)}/testRuns'
    request = Request(
        upstream_url,
        headers={
            'Authorization': get_auth_header(),
            'Accept': 'application/json',
        },
    )

    try:
        with urlopen(request, timeout=30) as response:
            raw_body = response.read().decode('utf-8', errors='replace')
            payload = json.loads(raw_body)
            return payload
    except HTTPError as error:
        error_body = error.read().decode('utf-8', errors='replace')
        try:
            payload = json.loads(error_body)
        except json.JSONDecodeError:
            payload = {'error': error_body or error.reason}

        raise HTTPException(status_code=error.code, detail=payload) from error
    except URLError as error:
        raise HTTPException(status_code=502, detail=f'Failed to reach BrowserStack: {error.reason}') from error
