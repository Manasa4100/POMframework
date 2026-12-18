import { expect, Locator, Page } from "@playwright/test";

export class SupplierPage{

    Page:Page
    readonly suppliersBtn: Locator
    readonly suppAddBtn : Locator
    readonly supplierNumber : Locator
    readonly supplierName : Locator
    readonly address : Locator
    readonly city : Locator
    readonly country : Locator
    readonly contPerson : Locator
    readonly phoneNumber : Locator
    readonly email : Locator
    readonly mobNumber : Locator
    readonly notes: Locator
    readonly addBtn : Locator
    readonly confirmOkayBtn : Locator
    readonly alertOkayBtn : Locator
    readonly searchIcon : Locator
    readonly searchTextbox : Locator
    readonly searchBtn : Locator
    private expNumber!: string
    
    //Constructor
    constructor(page:Page){
        this.Page=page
        this.suppliersBtn = page.getByText('Suppliers').last()
        this.suppAddBtn = page.locator('.glyphicon.glyphicon-plus.ewIcon').first()
        this.supplierNumber = page.getByRole('textbox', {name:'Supplier Number'})
        this.supplierName = page.getByRole('textbox', {name:'Supplier Name'})
        this.address = page.getByRole('textbox', {name:'Address'})
        this.city = page.getByRole('textbox', {name:'City'})
        this.country = page.getByRole('textbox', {name:'Country'})
        this.contPerson = page.getByRole('textbox', {name:'Contact Person'})
        this.phoneNumber = page.getByRole('textbox', {name:'Phone Number'})
        this.email = page.getByRole('textbox', {name:'Email'})
        this.mobNumber = page.getByRole('textbox', {name:'Mobile Number'})
        this.notes = page.getByRole('textbox', {name:'Notes'})
        this.addBtn = page.getByRole('button', {name:'Add'})
        this.confirmOkayBtn = page.getByRole('button', {name:'OK!', exact:true})
        this.alertOkayBtn = page.getByRole('button', {name:'OK'})
        this.searchIcon = page.locator('span[data-caption="Search"]')
        this.searchTextbox = page.locator('#psearch') 
        this.searchBtn = page.locator('#btnsubmit')

    }
    
//method to navidate to suppliers add page
public async navigateToAddSupplierPage(){
    await this.suppliersBtn.waitFor()
    await this.suppliersBtn.click()
    await this.suppAddBtn.waitFor()
    await this.suppAddBtn.click()
}

//method for filling and adding supplier
public async addSupplier(supplierName:string, address:string, city:string, country:string,
     contPerson:string, phoneNumber:string, email:string, mobNumber:string, notes: string){
await this.supplierNumber.waitFor()
this.expNumber = await this.supplierNumber.inputValue()
await this.supplierNumber.inputValue()
await this.supplierName.fill(supplierName)
await this.address.fill(address)
await this.city.fill(city)
await this.country.fill(country)
await this.contPerson.fill(contPerson)
await this.phoneNumber.fill(phoneNumber)
await this.email.fill(email)
await this.mobNumber.fill(mobNumber)
await this.notes.fill(notes)
await this.addBtn.click()
await this.confirmOkayBtn.waitFor()
await this.confirmOkayBtn.click()
await this.alertOkayBtn.waitFor()
await this.alertOkayBtn.click()
}
    
//Method to validate added supplier
public async validateNewSupp_in_suppTable(){
    //open search panel if it is not visible
    if(!await this.searchTextbox.isVisible()){
        await this.searchIcon.waitFor({state:"visible"})
        await this.searchIcon.click()
    }
    //step 2: Enter supplier number
    await this.searchTextbox.clear()
    await this.searchTextbox.fill(this.expNumber)

    //step 3: click search button
    await this.searchBtn.click()

    //step 4: Identify supplier table
    const webTable =  this.Page.locator('#tbl_a_supplierslist tbody')
    //identify supplier row
    const supplierRow = webTable.locator('tr').filter({hasText:this.expNumber})
    //verify supplier row visibility
    await expect(supplierRow).toBeVisible()
    //verify supplier number
    await expect(supplierRow).toContainText(this.expNumber)
    //print complete row
    console.log('Supplier row found in table : '+ this.expNumber)
    console.log('Entire supplier row: ')
    console.log(await supplierRow.innerText())
}








}