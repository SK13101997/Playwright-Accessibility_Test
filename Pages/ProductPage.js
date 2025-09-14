export class ProductPage{

constructor(page){
this.page=page


    
this.cartLink=page.locator('#shopping_cart_container')
this.CartItem=page.locator('//div[@class,"cart_item"]')


}
 async addProduct(productName,price ){
const productButton = this.page.locator(`
      //body/div[@id='page_wrapper']/div[@id='contents_wrapper']/div[@id='inventory_container']/div/div[@id='inventory_container']/div[@class='inventory_list']/div[1]`)
await productButton.click()
await this.cartLink.click()


 }

}
