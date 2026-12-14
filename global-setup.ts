<<<<<<< HEAD

import { chromium } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

async function globalSetup() {

    // Validate environment variables
    const baseURL = process.env.ORANGEHRM_BASE_URL;
    const username = process.env.ORANGEHRM_USERNAME;
    const password = process.env.ORANGEHRM_PASSWORD;

    if (!baseURL || !username || !password) {
        throw new Error(
            'Missing environment variables! Check your .env file.'
        );
    }

    const browser = await chromium.launch();
    const page = await browser.newPage();

    try {
        await page.goto(`${baseURL.replace(/\/$/, '')}/web/index.php/auth/login`);

        await page.getByPlaceholder('Username').fill(username);
        await page.getByPlaceholder('Password').fill(password);

        await page.getByRole('button', { name: 'Login' }).click();

        await page.waitForURL('**/dashboard/index');

        // Save authenticated session
        await page.context().storageState({
            path: 'playwright/.auth/user.json'
        });

        console.log('Login successful! Authentication state saved.');

    } finally {
        await browser.close();
    }
=======
import { chromium } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

// Runs ONCE before all tests (see globalSetup in playwright.config.ts).
// It logs in and saves the cookies to playwright/.auth/user.json,
// so every test can start already logged in (storageState).
async function globalSetup() {

    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto(process.env.ORANGEHRM_BASE_URL + '/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(process.env.ORANGEHRM_USERNAME!);
    await page.getByPlaceholder('Password').fill(process.env.ORANGEHRM_PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/dashboard/index');

    // Save the logged-in session
    await page.context().storageState({ path: 'playwright/.auth/user.json' });

    await browser.close();
>>>>>>> 258b2d61f563db74b04cec9d920264085a54c491
}

export default globalSetup;
