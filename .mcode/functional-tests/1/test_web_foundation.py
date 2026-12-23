import json
import os
import pytest
import requests

BASE = f"http://localhost:{os.environ.get('WEB_PORT', '3000')}"
WEB = os.path.join(os.path.dirname(__file__), "..", "..", "..", "web")


@pytest.fixture(scope="module", autouse=True)
def up():
    r = requests.get(f"{BASE}/auth/login", timeout=30)
    assert r.status_code == 200


def test_login_route_serves_spa_shell():
    r = requests.get(f"{BASE}/auth/login", timeout=30)
    assert r.status_code == 200
    assert "text/html" in r.headers["content-type"]
    assert "<html" in r.text.lower()


def test_app_css_compiles_with_theme_variables():
    r = requests.get(f"{BASE}/src/app.css", timeout=120)
    assert r.status_code == 200
    for var in ("--background", "--primary", "--primary-foreground"):
        assert var in r.text, var


@pytest.mark.parametrize("path", [
    "/src/lib/components/ui/button/button.svelte",
    "/src/lib/components/ui/stack/index.ts",
    "/src/lib/utils/cn.ts",
    "/src/lib/components/layouts/AuthPageLayout.svelte",
    "/src/routes/auth/login/+page.svelte",
])
def test_login_modules_compile(path):
    r = requests.get(f"{BASE}{path}", timeout=120)
    assert r.status_code == 200, r.text[:300]
    assert "error" not in r.text[:200].lower() or "Internal" not in r.text


def test_unknown_module_404():
    r = requests.get(f"{BASE}/src/lib/components/ui/nonexistent/x.svelte", timeout=30)
    assert r.status_code == 404


def test_components_json_valid():
    with open(os.path.join(WEB, "components.json")) as f:
        c = json.load(f)
    assert c["aliases"]["utils"].endswith("cn.ts")
    assert c["tailwind"]["css"] == "src/app.css"
