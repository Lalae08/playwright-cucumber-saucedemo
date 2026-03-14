const { Given, When, Then } = require('@cucumber/cucumber')
const LoginPage = require('../pages/LoginPage')
const ProductsPage = require('../pages/ProductsPage')
const CartPage = require('../pages/CartPage')
const CheckoutPage = require('../pages/CheckoutPage')
const assert = require('assert')

Given('el usuario tiene un producto en el carrito', async function () {

    this.loginPage = new LoginPage(this.page)
    this.productsPage = new ProductsPage(this.page)
    this.cartPage = new CartPage(this.page)
    this.checkoutPage = new CheckoutPage(this.page)

    await this.loginPage.goToLogin()
    await this.loginPage.login('standard_user','secret_sauce')

// AQUÍ estaba el problema
    await this.productsPage.addProduct("Sauce Labs Backpack")

    await this.productsPage.goToCart()

})

When('completa el proceso de compra', async function () {

// ir a checkout
    await this.cartPage.clickCheckout()

// llenar datos
    await this.checkoutPage.fillCheckoutInfo()

// continuar
    await this.checkoutPage.continueCheckout()

// finalizar
    await this.checkoutPage.finishCheckout()

})

Then('debería ver la confirmación de compra', async function () {

    const message = await this.checkoutPage.getConfirmation()

    assert(message.includes('Thank you for your order'))

})