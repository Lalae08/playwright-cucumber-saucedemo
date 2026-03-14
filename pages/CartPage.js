class CartPage {

    constructor(page){
        this.page = page
        this.checkoutBtn = '#checkout'
        this.productName = '.inventory_item_name'
    }

    async getProductName(){
        return await this.page.locator(this.productName).textContent()
    }

    async clickCheckout(){
        await this.page.locator(this.checkoutBtn).click()
    }

}

module.exports = CartPage