import { expect, Locator, Page } from "@playwright/test";

export class AdminLoginPage{
    //Declare variables
    Page:Page
    readonly usernameFd : Locator
    readonly passwordFd : Locator
    readonly loginBtn : Locator
    homePageIdentifier: Locator

//Initialize variabled using constructor
constructor(page:Page){
    this.Page=page
    this.usernameFd = page.getByRole('textbox', {name:'User Name'})
    this.passwordFd = page.getByRole('textbox', {name:'Password'})
    this.loginBtn = page.locator('#btnsubmit')
    this.homePageIdentifier = page.locator('#ewPageCaption')
}

//Writing methods or functions
public async launchURL(URL:string){
    await this.Page.goto(URL)
}

//function for login
  public async loginToApplication(user:string, pass:string){
    await this.usernameFd.waitFor()
    await this.usernameFd.clear()
    await this.usernameFd.fill(user)

    await this.passwordFd.clear()
    await this.passwordFd.fill(pass)
    await this.loginBtn.click()
    await expect(this.homePageIdentifier).toBeVisible()
  }




}