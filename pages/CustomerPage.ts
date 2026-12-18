            import { expect, Locator, Page } from "@playwright/test";

            export class CustomerPage{

            Page:Page
            readonly customersBtn: Locator
            readonly custAddBtn : Locator
            readonly customerNumber : Locator
            readonly customerName : Locator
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
            this.customersBtn = page.getByText('Customers').last()
            this.custAddBtn = page.locator('.glyphicon.glyphicon-plus.ewIcon').first()
            this.customerNumber = page.getByRole('textbox', {name:'Customer Number'})
            this.customerName = page.getByRole('textbox', {name:'Customer Name'})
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

            //method to navidate to customers add page
            public async navigateToAddCustomerPage(){
            await this.customersBtn.waitFor()
            await this.customersBtn.click()
            await this.custAddBtn.waitFor()
            await this.custAddBtn.click()
            }

            //method for filling and adding customer
            public async addCustomer(customerName:string, address:string, city:string, country:string,
            contPerson:string, phoneNumber:string, email:string, mobNumber:string, notes: string){
            await this.customerNumber.waitFor()
                        this.expNumber = await this.customerNumber.inputValue()
            await this.customerNumber.inputValue()
            await this.customerName.fill(customerName)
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

            //Method to validate added customer
            public async validateNewCust_in_custTable(){
            //open search panel if it is not visible
            if(!await this.searchTextbox.isVisible()){
            await this.searchIcon.waitFor({state:"visible"})
            await this.searchIcon.click()
            }
            //step 2: Enter customer number
            await this.searchTextbox.clear()
            await this.searchTextbox.fill(this.expNumber)

            //step 3: click search button
            await this.searchBtn.click()

            //step 4: Identify customer table
            const webTable =  this.Page.locator('#tbl_a_customerslist tbody')
            //identify customer row
            const customerRow = webTable.locator('tr').filter({hasText:this.expNumber})
            //verify customer row visibility
            await expect(customerRow).toBeVisible()
            //verify customer number
            await expect(customerRow).toContainText(this.expNumber)
            //print complete row
            console.log('customer row found in table : '+ this.expNumber)
            console.log('Entire customer row: ')
            console.log(await customerRow.innerText())
            }
            }