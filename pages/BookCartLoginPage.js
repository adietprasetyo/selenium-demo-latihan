class BookCartLoginPage {

    constructor(page) {

        this.page = page;

        this.loginButton =
            page.getByRole('button', { name: /login/i });

        this.usernameInput =
            page.getByLabel(/username/i);

        this.passwordInput =
            page.getByLabel(/password/i);
    }

    async open() {

        await this.page.goto(
            'https://bookcart.azurewebsites.net/'
        );
    }

    async openLoginPage() {

        await this.loginButton.first().click();
    }

    async enterUsername(username) {

        await this.usernameInput.fill(username);
    }

    async enterPassword(password) {

        await this.passwordInput.fill(password);
    }

    async clickLogin() {

        await this.loginButton.last().click();
    }

    async login(username, password) {

        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async getCurrentUrl() {

        return this.page.url();
    }
}

module.exports = { BookCartLoginPage };