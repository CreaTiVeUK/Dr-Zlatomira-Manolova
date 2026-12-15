import { test, expect } from '@playwright/test';

test.describe('Booking Flow', () => {
    test('User can select service and initiate booking', async ({ page }) => {
        // Login first
        await page.goto('/login');
        await page.fill('input[name="email"]', 'patient@example.com');
        await page.fill('input[name="password"]', 'password123');
        await page.click('button:has-text("Login")');

        await page.waitForURL((url: URL) => ['/', '/book', '/book/online'].includes(url.pathname), { timeout: 15000 });
        await page.goto('/book/online');

        // Ensure page is ready and authenticated (wait for step 1 to appear)
        await expect(page.getByText('1. Select Service')).toBeVisible({ timeout: 15000 });

        // The practice now offers a single 15-minute, 35 € visit.
        const consultation = page.getByRole('button', { name: /Consultation.*15 min.*35 €/ });
        await expect(consultation).toBeVisible();
        await consultation.click();

        // Pick a future consultation day; tomorrow may be closed.
        const nextDay = page.locator('.date-strip button:not([disabled])').nth(1);
        await nextDay.click();

        // Pick first available slot by time pattern (HH:mm)
        const slot = page.locator('button:not([disabled])').filter({ hasText: /^\d{2}:\d{2}$/ }).first();
        await expect(slot).toBeEnabled();
        await slot.click();

        // New Flow: Confirm Appointment section appears
        await expect(page.getByText(/Confirm Consultation for/)).toBeVisible();

        // Final Confirmation
        await page.getByRole('button', { name: 'CONFIRM APPOINTMENT' }).click();

        await expect(page).toHaveURL(/\/book\/success/, { timeout: 15000 });
    });
});
