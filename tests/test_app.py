"""Fast standard-library checks for the Python KrishiNext app.

Run from the project root:

    python -m unittest discover -s tests -v
"""

from __future__ import annotations

import contextlib
import io
import json
import unittest
import urllib.error
import urllib.request
from wsgiref.util import setup_testing_defaults

from krishinext import api, seed
from krishinext.paths import INDEX_FILE, PROJECT_ROOT, UI_DIR
from krishinext.server import start_server
from krishinext.wsgi import app as wsgi_app


class DatasetTests(unittest.TestCase):
    def test_counts_match_original_prototype(self) -> None:
        data = api.data_payload()
        self.assertEqual(len(data["farmers"]), 6)
        self.assertEqual(len(data["products"]), 12)
        self.assertEqual(len(data["orders"]), 8)
        self.assertEqual(len(data["notes"]), 3)
        self.assertEqual(data["buyer"]["name"], "Green Mart")

    def test_every_product_is_complete(self) -> None:
        required = {
            "id", "name", "kind", "farmerId", "price", "unit", "stock",
            "category", "harvest", "rating", "sold", "organic", "trend", "desc",
        }
        for product in seed.PRODUCTS:
            self.assertEqual(required - set(product), set(), product["id"])

    def test_snapshot_does_not_mutate_seed(self) -> None:
        data = api.data_payload()
        data["products"][0]["name"] = "Changed"
        self.assertEqual(seed.PRODUCTS[0]["name"], "Miniket Rice")

    def test_data_js_is_valid_javascript_payload(self) -> None:
        source = api.data_js()
        self.assertTrue(source.startswith("window.KN_DATA = "))
        payload = json.loads(source[len("window.KN_DATA = "):].rstrip().rstrip(";"))
        self.assertEqual(len(payload["products"]), 12)

    def test_bridge_exposes_platform(self) -> None:
        source = api.bridge_js()
        self.assertIn("window.KN = ", source)
        self.assertIn('"platform"', source)


class LayoutTests(unittest.TestCase):
    def test_ui_files_exist(self) -> None:
        for name in ("index.html", "app.js", "styles.css"):
            self.assertTrue((UI_DIR / name).is_file(), name)
        self.assertTrue((UI_DIR / "assets" / "mark-light.png").is_file())
        self.assertTrue((UI_DIR / "assets" / "fonts" / "poppins-latin-400-normal.woff2").is_file())

    def test_index_loads_runtime_scripts(self) -> None:
        html = INDEX_FILE.read_text(encoding="utf-8")
        for script in ("bridge.js", "data.js", "app.js"):
            self.assertIn(f'src="{script}"', html)


class ServerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.server = start_server("127.0.0.1", 0)

    @classmethod
    def tearDownClass(cls) -> None:
        cls.server.stop()

    def _get(self, path: str):
        return urllib.request.urlopen(self.server.url.rstrip("/") + path, timeout=5)

    def test_health(self) -> None:
        with self._get("/api/health") as response:
            payload = json.loads(response.read().decode("utf-8"))
        self.assertEqual(payload["app"], "KrishiNext")
        self.assertEqual(payload["status"], "ok")
        self.assertEqual(payload["data"]["products"], 12)

    def test_data_api(self) -> None:
        with self._get("/api/data") as response:
            payload = json.loads(response.read().decode("utf-8"))
        self.assertEqual(payload["orders"][0]["id"], "KN-2053")

    def test_generated_scripts(self) -> None:
        with self._get("/data.js") as response:
            body = response.read().decode("utf-8")
        self.assertIn("window.KN_DATA", body)
        with self._get("/bridge.js") as response:
            body = response.read().decode("utf-8")
        self.assertIn("window.KN", body)

    def test_home_page_and_asset(self) -> None:
        with self._get("/") as response:
            html = response.read().decode("utf-8")
        self.assertIn("<title>KrishiNext</title>", html)
        with self._get("/assets/mark-light.png") as response:
            self.assertEqual(response.status, 200)
            self.assertGreater(len(response.read()), 1000)

    def test_hidden_files_are_blocked(self) -> None:
        with self.assertRaises(urllib.error.HTTPError) as caught:
            self._get("/.gitignore")
        self.assertEqual(caught.exception.code, 404)

    def test_closed_browser_connection_is_not_reported(self) -> None:
        output = io.StringIO()
        try:
            raise ConnectionResetError(10054, "connection reset")
        except ConnectionResetError:
            with contextlib.redirect_stderr(output):
                self.server.httpd.handle_error(None, ("127.0.0.1", 0))
        self.assertEqual(output.getvalue(), "")


class WsgiTests(unittest.TestCase):
    """The Vercel entrypoint must behave like the local server."""

    @staticmethod
    def _call(path: str, method: str = "GET"):
        environ = {"REQUEST_METHOD": method, "PATH_INFO": path}
        setup_testing_defaults(environ)
        captured = {}

        def start_response(status, headers, exc_info=None):
            captured["status"] = status
            captured["headers"] = dict(headers)

        body = b"".join(wsgi_app(environ, start_response))
        return captured["status"], captured["headers"], body

    def test_entrypoint_is_callable(self) -> None:
        self.assertTrue(callable(wsgi_app))

    def test_home_page(self) -> None:
        status, headers, body = self._call("/")
        self.assertEqual(status, "200 OK")
        self.assertIn("<title>KrishiNext</title>", body.decode("utf-8"))
        self.assertIn("text/html", headers["Content-Type"])

    def test_health_and_data(self) -> None:
        status, _, body = self._call("/api/health")
        self.assertEqual(status, "200 OK")
        self.assertEqual(json.loads(body)["app"], "KrishiNext")

        status, _, body = self._call("/api/data")
        self.assertEqual(status, "200 OK")
        self.assertEqual(len(json.loads(body)["products"]), 12)

    def test_generated_javascript(self) -> None:
        status, _, body = self._call("/data.js")
        self.assertEqual(status, "200 OK")
        self.assertIn("window.KN_DATA", body.decode("utf-8"))

        status, _, body = self._call("/bridge.js")
        self.assertEqual(status, "200 OK")
        self.assertIn("window.KN", body.decode("utf-8"))

    def test_static_assets_and_mime_types(self) -> None:
        status, headers, body = self._call("/styles.css")
        self.assertEqual(status, "200 OK")
        self.assertIn("text/css", headers["Content-Type"])

        status, headers, body = self._call("/assets/fonts/poppins-latin-400-normal.woff2")
        self.assertEqual(status, "200 OK")
        self.assertIn("font/woff2", headers["Content-Type"])
        self.assertGreater(len(body), 1000)

    def test_head_has_headers_but_no_body(self) -> None:
        status, headers, body = self._call("/index.html", "HEAD")
        self.assertEqual(status, "200 OK")
        self.assertGreater(int(headers["Content-Length"]), 0)
        self.assertEqual(body, b"")

    def test_missing_and_hidden_files_are_404(self) -> None:
        for path in ("/missing.html", "/.gitignore", "/../pyproject.toml"):
            status, _, _ = self._call(path)
            self.assertEqual(status, "404 Not Found", path)

    def test_non_read_methods_are_rejected(self) -> None:
        status, headers, _ = self._call("/", "POST")
        self.assertEqual(status, "405 Method Not Allowed")
        self.assertEqual(headers["Allow"], "GET, HEAD")


class DeploymentConfigTests(unittest.TestCase):
    """Vercel must load the WSGI app and bundle the UI assets."""

    def test_entrypoint_points_to_wsgi_app(self) -> None:
        text = (PROJECT_ROOT / "pyproject.toml").read_text(encoding="utf-8")
        self.assertIn("[tool.vercel]", text)
        self.assertIn('entrypoint = "krishinext.wsgi:app"', text)
        # The old script entry made Vercel look for ``app`` in cli.py.
        self.assertNotIn("[project.scripts]", text)

    def test_ui_assets_are_included_in_the_function(self) -> None:
        text = (PROJECT_ROOT / "vercel.json").read_text(encoding="utf-8")
        self.assertIn('"krishinext/wsgi.py"', text)
        self.assertIn('"krishinext/ui/**"', text)


if __name__ == "__main__":
    unittest.main()
