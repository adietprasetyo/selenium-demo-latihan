class SauceLoginPage {

    constructor(page) {
        this.page = page;

        // Locator
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    // Membuka halaman login
    async open() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    // Mengisi username
    async enterUsername(username) {
        await this.usernameInput.fill(username);
    }

    // Mengisi password
    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    // Klik login
    async clickLogin() {
        await this.loginButton.click();
    }

    // Login lengkap
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    // Mengambil error message
    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }
}

module.exports = { SauceLoginPage };