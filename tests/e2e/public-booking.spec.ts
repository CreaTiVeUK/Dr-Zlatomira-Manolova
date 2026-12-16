import { test, expect } from '@playwright/test';

/**
 * /book is public: no auth redirect, two ways to book (call or Superdoc),
 * and every "Book" button on the site leads to it rather than to /login.
 */
test.describe('Public booking', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('/book renders for anonymous visitors with call and Superdoc options', async ({ page }) => {
        const res = await page.goto('/book');
        expect(res?.status()).toBe(200);
        await expect(page).toHaveURL(/\/book$/);

        const call = page.locator('main a[href="tel:+359885557110"]').first();
        await expect(call).toBeVisible();
        await expect(call).toContainText('088 555 7110');

        const superdoc = page.locator('main a[href="https://superdoc.bg/lekar/zlatomira-manolova"]').first();
        await expect(superdoc).toHaveAttribute('target', '_blank');
        await expect(superdoc).toHaveAttribute('rel', /noopener/);

        await expect(page.getByText('Ако детето е болно - обадете се, ще ви насочим.')).toBeVisible();
    });

    test('no booking link on the home page points at /login, and the header has no login link', async ({ page }) => {
        await page.goto('/');
        await expect(page.locator('a[href^="/login"]')).toHaveCount(0);
        await expect(page.locator('header a[href="/book"]').first()).toBeAttached();
    });

    test('outside /book, the only call links are the header and the floating button', async ({ page }) => {
        for (const path of ['/', '/about', '/services', '/contact']) {
            await page.goto(path);
            await expect(page.locator('a[href^="tel:+359"]'), path).toHaveCount(2);
        }
    });

    test('the signed-in calendar still requires an account', async ({ page }) => {
        await page.goto('/book/online');
        await page.waitForURL(/\/login/, { timeout: 15000 });
    });

    test('/login stays reachable and is noindex', async ({ page }) => {
        await page.goto('/login');
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    });
});
