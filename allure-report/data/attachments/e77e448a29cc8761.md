# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: singleData.spec.ts >> ERP Modules Inventory >> Validate Customer
- Location: tests\singleData.spec.ts:17:5

# Error details

```
Error: locator.waitFor: Error: strict mode violation: getByText('Customers') resolved to 2 elements:
    1) <a href="a_customerslist.php">Customers</a> aka locator('#mmi_a_customers').getByText('Customers')
    2) <a href="a_customerslist.php">Customers</a> aka getByRole('link', { name: 'Customers' })

Call log:
  - waiting for getByText('Customers') to be visible

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - link "Stock Accounting" [ref=f1e6] [cursor=pointer]:
      - /url: /
    - strong [ref=f1e9]: Stock Accounting
    - generic [ref=f1e12]:
      - text: "User Name:"
      - strong [ref=f1e13]: Administrator
      - text: "|"
      - link "Logout" [ref=f1e14] [cursor=pointer]:
        - /url: javascript:void(0);
  - text:                             
  - generic [ref=f1e17]:
    - list [ref=f1e18]:
      - listitem [ref=f1e19]:
        - link "Dashboard" [ref=f1e20] [cursor=pointer]:
          - /url: ""
      - listitem [ref=f1e21]:
        - link "Stock Items" [ref=f1e22] [cursor=pointer]:
          - /url: /a_stock_itemslist.php?cmd=resetall
      - listitem [ref=f1e24]:
        - link "Suppliers" [ref=f1e25] [cursor=pointer]:
          - /url: /a_supplierslist.php
      - listitem [ref=f1e26]:
        - link "Purchases" [ref=f1e27] [cursor=pointer]:
          - /url: /a_purchaseslist.php?cmd=resetall
      - listitem [ref=f1e28]:
        - link "Customers" [ref=f1e29] [cursor=pointer]:
          - /url: /a_customerslist.php
      - listitem [ref=f1e30]:
        - link "Sales" [ref=f1e31] [cursor=pointer]:
          - /url: /a_saleslist.php?cmd=resetall
      - listitem [ref=f1e32]:
        - link "Outstandings" [ref=f1e33] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f1e35]:
        - link "Administrator" [ref=f1e36] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f1e38]:
        - link " Help (Categories)" [ref=f1e39] [cursor=pointer]:
          - /url: /help_categorieslist.php
          - generic [ref=f1e40]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f1e42]:
        - link " Settings" [ref=f1e43] [cursor=pointer]:
          - /url: "#"
          - generic [ref=f1e44]: 
          - text: Settings
        - text:          
      - listitem [ref=f1e46]:
        - link " Logout" [ref=f1e47] [cursor=pointer]:
          - /url: /logout.php
          - generic [ref=f1e48]: 
          - text: Logout
    - list
  - generic [ref=f1e51]:
    - generic [ref=f1e52]:
      - list [ref=f1e53]:
        - listitem [ref=f1e54]:
          - link "" [ref=f1e55] [cursor=pointer]:
            - /url: /index.php
        - listitem [ref=f1e57]: / Dashboard
        - link "" [ref=f1e58] [cursor=pointer]:
          - /url: javascript:void(0);
      - generic [ref=f1e61]:
        - generic [ref=f1e62] [cursor=pointer]:
          - radio "en" [checked]
          - text: en
        - generic [ref=f1e63] [cursor=pointer]:
          - radio "id"
          - text: id
    - generic [ref=f1e64]:
      - generic [ref=f1e66]:
        - strong [ref=f1e68]: Purchases
        - table [ref=f1e70]:
          - rowgroup [ref=f1e71]:
            - row [ref=f1e72]:
              - rowheader "Total Amount" [ref=f1e73]
              - cell "500,535,024.00" [ref=f1e74]
            - row [ref=f1e75]:
              - rowheader "Total Payment" [ref=f1e76]
              - cell "471,315,491.00" [ref=f1e77]
            - row [ref=f1e78]:
              - rowheader "Total Balance" [ref=f1e79]
              - cell "29,093,533.00" [ref=f1e80]
      - generic [ref=f1e82]:
        - strong [ref=f1e84]: Sales
        - table [ref=f1e86]:
          - rowgroup [ref=f1e87]:
            - row [ref=f1e88]:
              - rowheader "Total Amount" [ref=f1e89]
              - cell "7,806,950.00" [ref=f1e90]
            - row [ref=f1e91]:
              - rowheader "Discount Amount" [ref=f1e92]
              - cell "326,440.00" [ref=f1e93]
            - row [ref=f1e94]:
              - rowheader "Tax Amount" [ref=f1e95]
              - cell "617,650.00" [ref=f1e96]
            - row [ref=f1e97]:
              - rowheader "Total Payment" [ref=f1e98]
              - cell "5,498,531.00" [ref=f1e99]
            - row [ref=f1e100]:
              - rowheader "Total Balance" [ref=f1e101]
              - cell "2,599,129.00" [ref=f1e102]
      - generic [ref=f1e104]:
        - strong [ref=f1e106]: Purchases Outstandings
        - table [ref=f1e108]:
          - rowgroup [ref=f1e109]:
            - row [ref=f1e110]:
              - rowheader "Supplier Name" [ref=f1e111]
              - cell "Fourth Supplier" [ref=f1e112]
            - row [ref=f1e113]:
              - rowheader "Balance" [ref=f1e114]
              - cell "1,700,000.00" [ref=f1e115]
      - generic [ref=f1e117]:
        - strong [ref=f1e119]: Sales Outstandings
        - table [ref=f1e121]:
          - rowgroup [ref=f1e122]:
            - row [ref=f1e123]:
              - columnheader "Customer Name" [ref=f1e124]
              - columnheader "Balance" [ref=f1e125]
          - rowgroup [ref=f1e126]:
            - row [ref=f1e127]:
              - cell "REKHA" [ref=f1e128]
              - cell "900,000.00" [ref=f1e129]
            - row [ref=f1e130]:
              - cell "Test123" [ref=f1e131]
              - cell "109,000.00" [ref=f1e132]
            - row [ref=f1e133]:
              - cell "Test123" [ref=f1e134]
              - cell "2,200.00" [ref=f1e135]
            - row [ref=f1e136]:
              - cell "Test123" [ref=f1e137]
              - cell "108,890.00" [ref=f1e138]
            - row [ref=f1e139]:
              - cell "Hari" [ref=f1e140]
              - cell "113,889.00" [ref=f1e141]
            - row [ref=f1e142]:
              - cell "Hari" [ref=f1e143]
              - cell "109,900.00" [ref=f1e144]
            - row [ref=f1e145]:
              - cell "Seela Manvi" [ref=f1e146]
              - cell "109,000.00" [ref=f1e147]
  - generic [ref=f1e149]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f1e150] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com/
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f1e151] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f1e152] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f1e153] [cursor=pointer]:
      - /url: javascript:void(0);
```

# Test source

```ts
  1   |             import { expect, Locator, Page } from "@playwright/test";
  2   | 
  3   |             export class CustomerPage{
  4   | 
  5   |             Page:Page
  6   |             readonly customersBtn: Locator
  7   |             readonly custAddBtn : Locator
  8   |             readonly customerNumber : Locator
  9   |             readonly customerName : Locator
  10  |             readonly address : Locator
  11  |             readonly city : Locator
  12  |             readonly country : Locator
  13  |             readonly contPerson : Locator
  14  |             readonly phoneNumber : Locator
  15  |             readonly email : Locator
  16  |             readonly mobNumber : Locator
  17  |             readonly notes: Locator
  18  |             readonly addBtn : Locator
  19  |             readonly confirmOkayBtn : Locator
  20  |             readonly alertOkayBtn : Locator
  21  |             readonly searchIcon : Locator
  22  |             readonly searchTextbox : Locator
  23  |             readonly searchBtn : Locator
  24  |             private expNumber!: string
  25  | 
  26  |             //Constructor
  27  |             constructor(page:Page){
  28  |             this.Page=page
  29  |             this.customersBtn = page.getByText('Customers')
  30  |             this.custAddBtn = page.locator('.glyphicon.glyphicon-plus.ewIcon').first()
  31  |             this.customerNumber = page.getByRole('textbox', {name:'Customer Number'})
  32  |             this.customerName = page.getByRole('textbox', {name:'Customer Name'})
  33  |             this.address = page.getByRole('textbox', {name:'Address'})
  34  |             this.city = page.getByRole('textbox', {name:'City'})
  35  |             this.country = page.getByRole('textbox', {name:'Country'})
  36  |             this.contPerson = page.getByRole('textbox', {name:'Contact Person'})
  37  |             this.phoneNumber = page.getByRole('textbox', {name:'Phone Number'})
  38  |             this.email = page.getByRole('textbox', {name:'Email'})
  39  |             this.mobNumber = page.getByRole('textbox', {name:'Mobile Number'})
  40  |             this.notes = page.getByRole('textbox', {name:'Notes'})
  41  |             this.addBtn = page.getByRole('button', {name:'Add'})
  42  |             this.confirmOkayBtn = page.getByRole('button', {name:'OK!', exact:true})
  43  |             this.alertOkayBtn = page.getByRole('button', {name:'OK'})
  44  |             this.searchIcon = page.locator('.glyphicon glyphicon-search ewIcon')
  45  |             this.searchTextbox = page.locator("//input[@id='psearch']")
  46  |             this.searchBtn = page.getByRole('button', {name:'Search'})
  47  | 
  48  |             }
  49  | 
  50  |             //method to navidate to customers add page
  51  |             public async navigateToAddCustomerPage(){
> 52  |             await this.customersBtn.waitFor()
      |                                     ^ Error: locator.waitFor: Error: strict mode violation: getByText('Customers') resolved to 2 elements:
  53  |             await this.customersBtn.click()
  54  |             await this.custAddBtn.waitFor()
  55  |             await this.custAddBtn.click()
  56  |             }
  57  | 
  58  |             //method for filling and adding customer
  59  |             public async addCustomer(customerName:string, address:string, city:string, country:string,
  60  |             contPerson:string, phoneNumber:string, email:string, mobNumber:string, notes: string){
  61  |             await this.customerNumber.waitFor()
  62  |             await this.customerNumber.inputValue()
  63  |             await this.customerName.fill(customerName)
  64  |             await this.address.fill(address)
  65  |             await this.city.fill(city)
  66  |             await this.country.fill(country)
  67  |             await this.contPerson.fill(contPerson)
  68  |             await this.phoneNumber.fill(phoneNumber)
  69  |             await this.email.fill(email)
  70  |             await this.mobNumber.fill(mobNumber)
  71  |             await this.notes.fill(notes)
  72  |             await this.addBtn.click()
  73  |             await this.confirmOkayBtn.waitFor()
  74  |             await this.confirmOkayBtn.click()
  75  |             await this.alertOkayBtn.waitFor()
  76  |             await this.alertOkayBtn.click()
  77  |             this.expNumber = await this.customerNumber.inputValue()
  78  |             }
  79  | 
  80  |             //Method to validate added customer
  81  |             public async validateNewCust_in_custTable(){
  82  |             //open search panel if it is not visible
  83  |             if(!await this.searchTextbox.isVisible()){
  84  |             await this.searchIcon.waitFor({state:"visible"})
  85  |             await this.searchIcon.click()
  86  |             }
  87  |             //step 2: Enter customer number
  88  |             await this.searchTextbox.clear()
  89  |             await this.searchTextbox.fill(this.expNumber)
  90  | 
  91  |             //step 3: click search button
  92  |             await this.searchBtn.click()
  93  | 
  94  |             //step 4: Identify customer table
  95  |             const webTable =  this.Page.locator('#tbl_a_customerslist tbody')
  96  |             //identify customer row
  97  |             const customerRow = webTable.locator('tr').filter({hasText:this.expNumber})
  98  |             //verify customer row visibility
  99  |             await expect(customerRow).toBeVisible()
  100 |             //verify customer number
  101 |             await expect(customerRow).toContainText(this.expNumber)
  102 |             //print complete row
  103 |             console.log('customer row found in table : '+ this.expNumber)
  104 |             console.log('Entire customer row: ')
  105 |             console.log(await customerRow.innerText())
  106 |             }
  107 |             }
```