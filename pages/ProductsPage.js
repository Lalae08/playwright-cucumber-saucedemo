class ProductsPage {

    constructor(page){
        this.page = page
        this.cartIcon = '.shopping_cart_link'
        this.cartBadge = '.shopping_cart_badge'
    }

    async addProduct(productName){
        const id = productName.toLowerCase().replaceAll(' ','-')
        await this.page.locator(`#add-to-cart-${id}`).click()
    }

    async removeProduct(productName){
        const id = productName.toLowerCase().replaceAll(' ','-')
        await this.page.locator(`#remove-${id}`).click()
    }

    async getCartCount(){
        return await this.page.locator(this.cartBadge).count()
    }

    async goToCart(){
        await this.page.locator(this.cartIcon).click()
    }

}

module.exports = ProductsPage