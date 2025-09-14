


export class LoginPage{

constructor(page){

this.page=page
this.UsernameInput=page.locator('#user-name')
this.PasswordInput=page.locator('#password')
this.loginBtn=page.locator('#login-button')


}

async fillDetail(username,passowrd){
await this.page.goto("https://www.saucedemo.com/v1/index.html")
await this.UsernameInput.fill(username)
await this.PasswordInput.fill(passowrd)
await this.loginBtn.click()


}




}