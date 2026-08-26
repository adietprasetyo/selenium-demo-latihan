# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: bookcart-login.spec.js >> BookCart - Login Test >> BC-LOGIN-001 - Membuka halaman login
- Location: tests\bookcart-login.spec.js:19:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e4]:
      - button "Book Cart" [ref=e6] [cursor=pointer]:
        - img [ref=e7]: book
      - combobox "search" [ref=e14]
      - generic [ref=e15]:
        - button [ref=e16] [cursor=pointer]:
          - img [ref=e17]:
            - text: shopping_cart
            - generic: "0"
        - button "Login" [active] [ref=e20] [cursor=pointer]
        - link [ref=e24] [cursor=pointer]:
          - /url: /swagger/index.html
          - generic [ref=e25]:
            - img "Swagger icon" [ref=e27]
            - text: Swagger
        - link " GitHub" [ref=e30] [cursor=pointer]:
          - /url: https://github.com/AnkitSharma-007/bookcart
          - generic [ref=e31]:
            - generic [ref=e32]: 
            - text: GitHub
    - generic [ref=e38]:
      - generic [ref=e39]:
        - generic [ref=e40]: Login
        - generic [ref=e42]:
          - text: New User?
          - button "Register" [ref=e43] [cursor=pointer]
      - generic [ref=e48]:
        - generic [ref=e51]:
          - generic [ref=e52]:
            - text: Username
            - generic [ref=e53]: "*"
          - textbox "Username" [ref=e55]
        - generic [ref=e59]:
          - generic [ref=e60]:
            - text: Password
            - generic [ref=e61]: "*"
          - textbox "Password" [ref=e63]
          - img [ref=e65]: visibility_off
        - button "Login" [ref=e68] [cursor=pointer]
  - generic: Login
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | const { BookCartLoginPage } =
  4  |     require('../pages/BookCartLoginPage');
  5  | 
  6  | test.describe('BookCart - Login Test', () => {
  7  | 
  8  |     let loginPage;
  9  | 
  10 |     test.beforeEach(async ({ page }) => {
  11 | 
  12 |         loginPage = new BookCartLoginPage(page);
  13 | 
  14 |         await loginPage.open();
  15 |         await loginPage.openLoginPage();
  16 |     });
  17 | 
  18 | 
  19 |     test('BC-LOGIN-001 - Membuka halaman login', async () => {
  20 | 
  21 |         try {
  22 | 
  23 |             const expectedResult = true;
  24 | 
  25 |             const actualResult =
  26 |                 (await loginPage.getCurrentUrl())
  27 |                     .includes('login');
  28 | 
  29 |             console.log(
  30 |                 'Expected Result:',
  31 |                 expectedResult
  32 |             );
  33 | 
  34 |             console.log(
  35 |                 'Actual Result:',
  36 |                 actualResult
  37 |             );
  38 | 
> 39 |             expect(actualResult).toBe(expectedResult);
     |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  40 | 
  41 |             console.log('Assertion: PASS');
  42 | 
  43 |         } catch (error) {
  44 | 
  45 |             console.error('Assertion: FAIL');
  46 |             console.error('Error:', error.message);
  47 | 
  48 |             throw error;
  49 |         }
  50 |     });
  51 | 
  52 | 
  53 |     test('BC-LOGIN-002 - Login dengan username dan password kosong', async () => {
  54 | 
  55 |         try {
  56 | 
  57 |             await loginPage.login('', '');
  58 | 
  59 |             const actualUrl =
  60 |                 await loginPage.getCurrentUrl();
  61 | 
  62 |             const expectedResult = true;
  63 | 
  64 |             const actualResult =
  65 |                 actualUrl.includes('login');
  66 | 
  67 |             console.log(
  68 |                 'Expected Result:',
  69 |                 expectedResult
  70 |             );
  71 | 
  72 |             console.log(
  73 |                 'Actual Result:',
  74 |                 actualResult
  75 |             );
  76 | 
  77 |             expect(actualResult).toBe(expectedResult);
  78 | 
  79 |             console.log('Assertion: PASS');
  80 | 
  81 |         } catch (error) {
  82 | 
  83 |             console.error('Assertion: FAIL');
  84 |             console.error('Error:', error.message);
  85 | 
  86 |             throw error;
  87 |         }
  88 |     });
  89 | 
  90 | });
```