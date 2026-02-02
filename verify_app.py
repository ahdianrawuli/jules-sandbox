from playwright.sync_api import sync_playwright, expect
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://127.0.0.1:5000")

        # Verify page title
        expect(page).to_have_title("Boba Bliss")

        # Verify menu items exist
        expect(page.locator(".drink-card").first).to_be_visible()

        # Click on "Classic Milk Tea"
        page.locator(".drink-card").filter(has_text="Classic Milk Tea").get_by_role("button", name="Add to Order").click()

        # Verify customization modal appears
        modal = page.locator("#customize-modal")
        expect(modal).to_be_visible()
        expect(page.locator("#customize-drink-name")).to_contain_text("Classic Milk Tea")

        # Take screenshot
        os.makedirs("/home/jules/verification", exist_ok=True)
        page.screenshot(path="/home/jules/verification/verification.png")

        browser.close()

if __name__ == "__main__":
    run()
