class LoginPage {

    constructor(page){
        this.page = page
        this.username = '#user-name'
        this.password = '#password'
        this.loginBtn = '#login-button'
        this.errorMessage = '[data-test="error"]'
    }

    async goToLogin(){
        await this.page.goto('https://www.saucedemo.com/')
    }

    async login(user,pass){
        await this.page.locator(this.username).fill(user)
        await this.page.locator(this.password).fill(pass)
        await this.page.locator(this.loginBtn).click()
    }

    async getError(){
        return await this.page.locator(this.errorMessage).textContent()
    }

}

module.exports = LoginPage