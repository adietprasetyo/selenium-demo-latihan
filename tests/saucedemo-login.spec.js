const { test, expect } = require('@playwright/test');

const { SauceLoginPage } = require('../pages/SauceLoginPage');
const { SauceProductsPage } = require('../pages/SauceProductsPage');

test.describe('SauceDemo - Login Test', () => {

    let loginPage;
    let productsPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new SauceLoginPage(page);
        productsPage = new SauceProductsPage(page);

        await loginPage.open();
    });


    // ==========================================
    // POSITIVE TEST
    // ==========================================

    test('SD-LOGIN-001 - Login dengan credential valid', async () => {

        try {

            const username = 'standard_user';
            const password = 'secret_sauce';

            // Action
            await loginPage.login(username, password);

            // Expected Result
            const expectedResult = 'Products';

            // Actual Result
            const actualResult =
                await productsPage.getPageTitle();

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


    // ==========================================
    // NEGATIVE TEST
    // ==========================================

    test('SD-LOGIN-002 - Login dengan username kosong', async () => {

        try {

            const username = '';
            const password = 'secret_sauce';

            await loginPage.login(username, password);

            const expectedResult =
                'Epic sadface: Username is required';

            const actualResult =
                await loginPage.getErrorMessage();

            console.log('Expected Result:', expectedResult);
            console.log('Actual Result:', actualResult.trim());

            expect(actualResult.trim()).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });


    test('SD-LOGIN-003 - Login dengan password kosong', async () => {

        try {

            const username = 'standard_user';
            const password = '';

            await loginPage.login(username, password);

            const expectedResult =
                'Epic sadface: Password is required';

            const actualResult =
                await loginPage.getErrorMessage();

            console.log('Expected Result:', expectedResult);
            console.log('Actual Result:', actualResult.trim());

            expect(actualResult.trim()).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });


    test('SD-LOGIN-004 - Login dengan username salah', async () => {

        try {

            const username = 'wrong_user';
            const password = 'secret_sauce';

            await loginPage.login(username, password);

            const expectedResult =
                'Epic sadface: Username and password do not match any user in this service';

            const actualResult =
                await loginPage.getErrorMessage();

            console.log('Expected Result:', expectedResult);
            console.log('Actual Result:', actualResult.trim());

            expect(actualResult.trim()).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });


    test('SD-LOGIN-005 - Login dengan password salah', async () => {

        try {

            const username = 'standard_user';
            const password = 'wrong_password';

            await loginPage.login(username, password);

            const expectedResult =
                'Epic sadface: Username and password do not match any user in this service';

            const actualResult =
                await loginPage.getErrorMessage();

            console.log('Expected Result:', expectedResult);
            console.log('Actual Result:', actualResult.trim());

            expect(actualResult.trim()).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });


    test('SD-LOGIN-006 - Username dan password salah', async () => {

        try {

            const username = 'wrong_user';
            const password = 'wrong_password';

            await loginPage.login(username, password);

            const expectedResult =
                'Epic sadface: Username and password do not match any user in this service';

            const actualResult =
                await loginPage.getErrorMessage();

            console.log('Expected Result:', expectedResult);
            console.log('Actual Result:', actualResult.trim());

            expect(actualResult.trim()).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });

});