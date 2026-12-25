import test, { chromium } from '@playwright/test';

test('launching browser', async () => {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page  = await context.newPage();

    await page.goto("https://www.amazon.com/");
});