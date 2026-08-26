const { test, expect } = require('@playwright/test');

const { SauceLoginPage } = require('../pages/SauceLoginPage');
const { SauceAboutPage } = require('../pages/SauceAboutPage');

test.describe('SauceDemo - About Page', () => {

    let loginPage;
    let aboutPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new SauceLoginPage(page);
        aboutPage = new SauceAboutPage(page);

        await loginPage.open();

        // Login terlebih dahulu
        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );
    });


    test('SD-ABOUT-001 - Membuka About Page', async () => {

        try {

            // Action
            await aboutPage.openAboutPage();

            // Expected Result
            const expectedResult =
                'https://saucelabs.com/';

            // Actual Result
            const actualResult =
                await aboutPage.getCurrentUrl();

            console.log('Expected Result:', expectedResult);
            console.log('Actual Result:', actualResult);

            // Assertion
            expect(actualResult).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });

});