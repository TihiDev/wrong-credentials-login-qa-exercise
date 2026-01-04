import {test, expect} from '@playwright/test'

//mywrongtestuseremail@gmail.com
//mywrongpass

test('wrong credentials', async ({page}) =>{
    await page.goto('https://automationexercise.com')
        // Consent kezeles
    const consentButton = page.getByRole('button', { name: 'Consent' })
        if (await consentButton.count() > 0) {
            await consentButton.first().click({ force: true })
    // varunk mig eltunik az overlay
            await page.waitForSelector('.fc-consent-root', { state: 'hidden', timeout: 5000 })
        }
        await expect(page.locator('h2:has-text("Features Items")')).toBeVisible()
        await page.locator('li a[href="/login"]').click()
        await expect(page.locator('h2:has-text("Login to your account")')).toBeVisible()
        await page.locator('input[data-qa="login-email"]').fill('mywrongtestuseremail@gmail.com')
        await page.locator('input[data-qa="login-password"]').fill('mywrongpass')
        await page.locator('button[data-qa="login-button"]').click()
        await expect(page.locator('p:has-text("Your email or password is incorrect!")')).toBeVisible()
})