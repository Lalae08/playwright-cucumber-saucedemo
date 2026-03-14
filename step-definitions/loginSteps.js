const { Given, When, Then } = require('@cucumber/cucumber')
const LoginPage = require('../pages/LoginPage')
const assert = require('assert')

Given('el usuario abre la página de login', async function () {

    this.loginPage = new LoginPage(this.page)
    await this.loginPage.goToLogin()

})

When('ingresa usuario {string}', async function (user) {

    this.user = user

})

When('ingresa password {string}', async function (pass) {

    this.pass = pass

})

When('hace clic en login', async function () {

    await this.loginPage.login(this.user,this.pass)

})

Then('debería ver la página de productos', async function () {

    await this.page.waitForURL('**/inventory.html')

})

Then('debería ver un mensaje de error', async function () {

    const error = await this.loginPage.getError()
    assert(error.includes('Epic sadface'))

})