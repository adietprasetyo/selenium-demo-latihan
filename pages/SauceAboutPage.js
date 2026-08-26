class SauceAboutPage {

    constructor(page) {
        this.page = page;

        this.menuButton = page.locator('#react-burger-menu-btn');
        this.aboutLink = page.locator('#about_sidebar_link');
    }

    async openAboutPage() {
        await this.menuButton.click();
        await this.aboutLink.click();
    }

    async getCurrentUrl() {
        return this.page.url();
    }
}

module.exports = { SauceAboutPage };