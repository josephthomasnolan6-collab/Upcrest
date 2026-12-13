"""Release smoke test. Use ENGINE=webkit or ENGINE=chromium."""
import os
from playwright.sync_api import sync_playwright

base = os.environ.get("BASE", "http://localhost:3000/Upcrest/")
engine = os.environ.get("ENGINE", "chromium")
with sync_playwright() as pw:
    browser = getattr(pw, engine).launch(**({"executable_path": "/usr/bin/chromium"} if engine=="chromium" else {}))
    p = browser.new_page(is_mobile=True,has_touch=True,viewport={"width":390,"height":844})
    p.set_default_timeout(5000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("request", lambda r: errors.append(r.url) if r.method!="GET" or not r.url.startswith(base) else None)
    def fits():
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"), p.url
        assert not errors, errors
    def tap(selector):
        target = p.locator(selector).first
        href = target.get_attribute("href")
        target.tap()
        if href: p.wait_for_url(base+href)
        fits()
    p.goto(base)
    tap("#menu")
    tap('#drawer a[href="demos.html"]')
    tap('a[href="demo-sales.html"]')
    tap("#recover")
    assert "0 missing" in p.inner_text("#result")
    tap("#sales .textLink")
    assert p.input_value("select")=="Business automation"
    tap("#example")
    for _ in range(2):
        tap("form .actions .primary")
    tap("form .btn.primary")
    assert "Nothing sent" in p.inner_text("output")
    assert "example.com" not in p.url
    tap("form button[type=reset]")
    assert not p.input_value("select") and not p.inner_text("output")
    p.go_back()
    assert p.locator("progress").evaluate("el=>el.value") == 1
    assert not p.input_value("select")
    tap("#example")
    tap("form .actions .primary")
    p.go_back()
    p.select_option("select", "")
    p.go_forward()
    assert p.is_visible("select[aria-invalid=true]")
    assert not errors, errors
    for width in [320,430,768]:
        p.set_viewport_size(dict(width=width,height=844))
        for route in ["brief.html","services.html","demos.html","enquiries.html","barber.html"]:
            p.goto(base+route)
            p.evaluate("document.fonts.ready")
            fits()
    print(engine,"PASS")
