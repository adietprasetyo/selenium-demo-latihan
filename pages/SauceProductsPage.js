class SauceProductsPage {

    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator('.title');
    }

    async getPageTitle() {
        return await this.pageTitle.textContent();
    }
}

module.exports = { SauceProductsPage };