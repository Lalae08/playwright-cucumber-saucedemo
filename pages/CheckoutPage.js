class CheckoutPage {

    constructor(page){
        this.page = page
        this.firstName = '#first-name'
        this.lastName = '#last-name'
        this.postalCode = '#postal-code'
        this.continueBtn = '#continue'
        this.finishBtn = '#finish'
        this.completeMessage = '.complete-header'
    }

    async fillCheckoutInfo(){
        await this.page.locator(this.firstName).fill('QA')
        await this.page.locator(this.lastName).fill('Automation')
        await this.page.locator(this.postalCode).fill('12345')
    }

    async continueCheckout(){
        await this.page.locator(this.continueBtn).click()
    }

    async finishCheckout(){
        await this.page.locator(this.finishBtn).click()
    }

    async getConfirmation(){
        return await this.page.locator(this.completeMessage).textContent()
    }

}

module.exports = CheckoutPage