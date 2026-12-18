# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: singleData.spec.ts >> ERP Modules Inventory >> Validate supplier
- Location: tests\singleData.spec.ts:11:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | 
  3  | export class AdminLoginPage{
  4  |     //Declare variables
  5  |     Page:Page
  6  |     readonly usernameFd : Locator
  7  |     readonly passwordFd : Locator
  8  |     readonly loginBtn : Locator
  9  |     homePageIdentifier: Locator
  10 | 
  11 | //Initialize variabled using constructor
  12 | constructor(page:Page){
  13 |     this.Page=page
  14 |     this.usernameFd = page.getByRole('textbox', {name:'User Name'})
  15 |     this.passwordFd = page.getByRole('textbox', {name:'Password'})
  16 |     this.loginBtn = page.locator('#btnsubmit')
  17 |     this.homePageIdentifier = page.locator('#ewPageCaption')
  18 | }
  19 | 
  20 | //Writing methods or functions
  21 | public async launchURL(URLL:string){
> 22 |     await this.Page.goto(URLL)
     |                     ^ Error: page.goto: url: expected string, got undefined
  23 | }
  24 | 
  25 | //function for login
  26 |   public async loginToApplication(user:string, pass:string){
  27 |     await this.usernameFd.waitFor()
  28 |     await this.usernameFd.clear()
  29 |     await this.usernameFd.fill(user)
  30 | 
  31 |     await this.passwordFd.clear()
  32 |     await this.passwordFd.fill(pass)
  33 |     await this.loginBtn.click()
  34 |     await expect(this.homePageIdentifier).toBeVisible()
  35 |   }
  36 | 
  37 | 
  38 | 
  39 | 
  40 | }
```