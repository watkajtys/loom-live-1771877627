from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        # Navigate to the app
        page.goto("http://localhost:5173/")
        
        # Wait for the app to load and the hero element to be visible
        page.wait_for_selector(".text-7xl", timeout=10000)
        
        # Wait a bit for animations (RollingNumber) to finish
        time.sleep(2)
        
        # Take a screenshot
        page.screenshot(path="verification/wealth_forecaster.png", full_page=True)
        
        browser.close()

if __name__ == "__main__":
    run()
