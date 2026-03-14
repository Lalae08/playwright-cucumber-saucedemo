const { Given, When, Then } = require('@cucumber/cucumber')
const LoginPage = require('../pages/LoginPage')
const ProductsPage = require('../pages/ProductsPage')
const assert = require('assert')

Given('el usuario inicia sesión con {string} y {string}', async function (user,pass){

    this.loginPage = new LoginPage(this.page)
    await this.loginPage.goToLogin()
    await this.loginPage.login(user,pass)

    this.productsPage = new ProductsPage(this.page)

})

When('agrega el producto {string} al carrito', async function (product){

    await this.productsPage.addProduct(product)

})

When('elimina el producto {string} del carrito', async function (product){

    await this.productsPage.removeProduct(product)

})

Then('el carrito debería mostrar un producto', async function (){

    const count = await this.productsPage.getCartCount()
    assert(count === 1)

})

Then('el carrito debería quedar vacío', async function () {

    const count = await this.productsPage.getCartCount()
    assert(count === 0)

})
