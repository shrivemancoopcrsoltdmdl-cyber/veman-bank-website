"""Run against the production server with Python Playwright and Chrome."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv("BASE_URL", "http://127.0.0.1:3100")
with sync_playwright() as api:
    browser = api.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
    for width in (1440, 1024, 768, 390, 320, 1150):
        page = browser.new_page(viewport={"width": width, "height": 920}, reduced_motion="reduce")
        page.set_default_timeout(6000)
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("response", lambda res: errors.append(res.url) if res.status >= 400 else None)
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.goto(url, wait_until="networkidle")

        # 1. Sticky header opacity & z-index
        header_style = page.evaluate("""() => {
            const s = getComputedStyle(document.querySelector('header'));
            return { bg: s.backgroundColor, z: Number(s.zIndex) };
        }""")
        assert header_style["z"] >= 50, header_style
        assert "rgba(0, 0, 0, 0)" not in header_style["bg"], header_style

        # 2. No 90vh blank spacer on .story, .grid uses align-items: start
        assert page.evaluate("getComputedStyle(document.querySelector('.story')).paddingBottom") == "0px"
        assert page.evaluate("getComputedStyle(document.querySelector('.grid')).alignItems") == "start"

        # 3. Formatted ₹ amount input
        assert page.locator("#amount").input_value() == "1,00,000"
        assert page.locator("#amount").get_attribute("inputmode") == "numeric"

        # 4. Report cover SVGs loaded cleanly with alt text
        covers = page.evaluate("""() => [...document.querySelectorAll('.reportGrid img')].map(img => ({
            src: img.getAttribute('src') || '',
            alt: img.getAttribute('alt') || '',
            complete: img.complete,
            w: img.naturalWidth
        }))""")
        assert len(covers) == 4, covers
        for c in covers:
            assert "cover-" in c["src"] and c["alt"].strip() and c["complete"] and c["w"] > 0, c

        # 5. Ensure no video element is rendered (zero video egress)
        assert page.locator("video").count() == 0

        if width in (1440, 1024, 768, 390):
            page.emulate_media(reduced_motion="no-preference")
            page.screenshot(path=f"tests/home-{width}.jpg")
            page.emulate_media(reduced_motion="reduce")
        if width in (1440, 390):
            page.click(".tour")
            page.wait_for_selector("#tour canvas")
            page.click(".spin button:last-child")
            if width == 1440:
                page.screenshot(path="tests/tour.jpg")
            page.keyboard.press("Escape")

        page.click(".switch button:last-child")
        page.keyboard.press("ArrowRight")
        assert page.locator("#gallery img").get_attribute("src") == "/palm.jpg"
        page.keyboard.press("Escape")

        for lang in ("en", "kn"):
            page.wait_for_selector(f"html[lang={lang}]")
            assert page.evaluate("document.body.scrollWidth") <= width

            # Test in-page report viewer modal, focus restoration, 4 views & 3D growth
            trigger = page.locator('[data-report="summary"]')
            trigger.scroll_into_view_if_needed()
            trigger.click()
            page.wait_for_selector("#report-viewer[open]")
            assert page.locator(".summaryTile").count() == 9
            assert page.locator(".verifyBadge").count() == 1
            assert page.locator(".reportOrigLink").count() == 0
            assert page.evaluate("document.body.scrollWidth") <= width
            if lang == "en" and width in (1440, 390):
                page.screenshot(path=f"tests/report-modal-{width}.jpg")

            # Switch to Growth tab
            page.locator('.reportModal-tabs button').nth(1).click()
            assert page.locator(".chart2dBars .chartCol").count() == 9
            assert page.locator(".reportTable tbody tr").count() == 9
            if width in (1440, 390) and lang == "en":
                page.locator(".historyModeBtns button").nth(1).click()
                page.wait_for_selector(".growth3d-stage canvas")
                page.locator(".historyModeBtns button").nth(0).click()

            # Switch to Board tab
            page.locator('.reportModal-tabs button').nth(2).click()
            assert page.locator(".boardCard").count() == 12
            assert page.locator(".boardCard-lead").count() == 2

            # Switch to Loan rates tab
            page.locator('.reportModal-tabs button').nth(3).click()
            assert page.locator(".rateBarRow").count() == 5

            # Esc closes and restores focus to trigger card
            page.keyboard.press("Escape")
            page.wait_for_selector("#report-viewer:not([open])", state="attached")
            assert page.evaluate("document.activeElement?.getAttribute('data-report')") == "summary"

            if width <= 1120:
                page.click("[data-do=menu]")
            page.click('nav a[href="#loans"]')
            page.wait_for_selector("#term")
            assert "3,369" in page.inner_text("output")
            page.fill("#term", "0")
            assert not page.locator("output strong").count()
            page.click("[data-product=fixed]")
            page.select_option("#kind", "3")
            page.check("#senior")
            assert "1,11,500" in page.inner_text("output")
            page.check("#benefit")
            assert "1,12,000" in page.inner_text("output") and not page.is_checked("#senior")
            page.uncheck("#benefit")
            page.click("[data-product=cumulative]")
            if lang == "en":
                assert "RD deposit calculator" in page.inner_text("#calc h3")
            page.select_option("#kind", "2")
            assert "43,76,997" in page.inner_text("output")
            assert page.locator(".calc-chart svg circle").count() == 2
            page.select_option("#kind", "0")
            page.fill("#amount", "1000")
            page.fill("#rate", "10.5")
            assert "12,698" in page.inner_text("output")
            assert "12,000" in page.inner_text(".calc-legend")
            assert "698" in page.inner_text(".calc-legend")
            page.fill("#amount", "1,00,000")
            page.click("[data-product=savings]")
            page.click("#products a")
            page.fill("#search", "mud")
            assert page.locator("#locations article").count() == 2
            page.fill("#search", "")
            assert page.locator("#locations article").count() == 9
            page.click(".bottom button")
            page.click("#privacy button")

            # Passbook: single active pill and stable after scroll
            page.click('[data-page="3"]')
            assert "3,999" in page.inner_text("#page")
            assert page.locator('[data-page][aria-pressed="true"]').count() == 1
            page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
            page.wait_for_timeout(120)
            assert page.locator('[data-page="3"]').get_attribute("aria-pressed") == "true"

            # Scroll-spy updates single active nav link
            page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
            page.wait_for_timeout(120)
            assert page.locator("nav a.active").count() == 1
            assert "active" in (page.locator('nav a[href="#home"]').get_attribute("class") or "")

            page.evaluate("document.getElementById('journey').scrollIntoView({behavior:'instant'})")
            page.wait_for_timeout(120)
            assert page.locator("nav a.active").count() == 1
            assert "active" in (page.locator('nav a[href="#journey"]').get_attribute("class") or "")

            page.evaluate("document.getElementById('rates').scrollIntoView({behavior:'instant'})")
            page.wait_for_timeout(120)
            assert page.locator("nav a.active").count() == 1

            page.evaluate("document.getElementById('branches').scrollIntoView({behavior:'instant'})")
            page.wait_for_timeout(120)
            assert page.locator("nav a.active").count() == 1
            assert "active" in (page.locator('nav a[href="#branches"]').get_attribute("class") or "")

            page.click("#journey details:first-of-type summary")
            page.select_option("#chart select", "4")
            assert page.locator(".bar").count() == 9
            assert page.evaluate("document.body.scrollWidth") <= width
            page.emulate_media(media="print")
            assert page.locator("#paper tr:visible").count() == 16
            page.emulate_media(media="screen")
            page.click("[data-do=language]")
            page.reload(wait_until="networkidle")

        assert not errors, errors
        page.close()
        print("PASS", width)
    browser.close()
