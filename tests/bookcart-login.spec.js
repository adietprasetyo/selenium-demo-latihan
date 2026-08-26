const { test, expect } = require('@playwright/test');

const { BookCartLoginPage } =
    require('../pages/BookCartLoginPage');

test.describe('BookCart - Login Test', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new BookCartLoginPage(page);

        await loginPage.open();
        await loginPage.openLoginPage();
    });


    test('BC-LOGIN-001 - Membuka halaman login', async () => {

        try {

            const expectedResult = true;

            const actualResult =
                (await loginPage.getCurrentUrl())
                    .includes('login');

            console.log(
                'Expected Result:',
                expectedResult
            );

            console.log(
                'Actual Result:',
                actualResult
            );

            expect(actualResult).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });


    test('BC-LOGIN-002 - Login dengan username dan password kosong', async () => {

        try {

            await loginPage.login('', '');

            const actualUrl =
                await loginPage.getCurrentUrl();

            const expectedResult = true;

            const actualResult =
                actualUrl.includes('login');

            console.log(
                'Expected Result:',
                expectedResult
            );

            console.log(
                'Actual Result:',
                actualResult
            );

            expect(actualResult).toBe(expectedResult);

            console.log('Assertion: PASS');

        } catch (error) {

            console.error('Assertion: FAIL');
            console.error('Error:', error.message);

            throw error;
        }
    });

});