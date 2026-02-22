class LoginPage {

constructor(page) {
    this.page = page;
    this.userName = page.getByPlaceholder('Username')
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.locator(".oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button")


}

async loginToApplication(username, password) {
await this.userName.fill(username);
await this.password.fill(password);
await this.loginButton.click();

}

async goTo() {
    try {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", { waitUntil: 'networkidle', timeout: 40000 });
    } catch (error) {
        // If network idle times out, just continue - the page is likely loaded enough
        if (!error.message.includes('Timeout')) {
            throw error;
        }
    }
}

}module.exports = { LoginPage };
