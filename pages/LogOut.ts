import { Locator, Page } from "@playwright/test";

export class LogOut{
    Page:Page
    readonly logOutBtn: Locator

    constructor(page:Page){
     this.Page= page
     this.logOutBtn = page.locator('#mi_logout')
    }

    //method for logout
    public async logOutMethod(){
        await this.logOutBtn.waitFor()
        await this.logOutBtn.click()
    }
}