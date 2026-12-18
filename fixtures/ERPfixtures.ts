import { AdminLoginPage } from "../pages/AdminLoginPage"
import { CustomerPage } from "../pages/CustomerPage"
import { LogOut } from "../pages/LogOut"
import { SupplierPage } from "../pages/SupplierPage"
import {test as base, expect} from '@playwright/test'

//Instead of importing packages and import methods all the time in each test case, we use custom fixtures, but we don't do any testing here
type stockFixture = {
    loginPageFix: AdminLoginPage
    supplierPageFix: SupplierPage
    customerPageFix: CustomerPage
    logoutPageFix: LogOut
}

export const test = base.extend<stockFixture>({

 //Create fixture for login page
     loginPageFix: async({page}, use) =>{
        const loginPageFix = new AdminLoginPage(page)
        await loginPageFix.launchURL(process.env.BASE_URL!)
        await loginPageFix.loginToApplication(process.env.BASE_USERNAME!, process.env.BASE_PASSWORD!)
        await use(loginPageFix)
     },

 //Create fixture for supplier page
      supplierPageFix: async({page, loginPageFix}, use) =>{
        const supplierPageFix = new SupplierPage(page)   //here page is what we have given parameter in comstructor
        await supplierPageFix.navigateToAddSupplierPage()
        //addSupplier() and validateNewSupp_in_suppTable() methods are not called here, as we should not pass data here, as it is main functionality
        await use(supplierPageFix)
     },

     //Create fixture for customer page
      customerPageFix: async({page, loginPageFix}, use) =>{
        const customerPageFix = new CustomerPage(page)   //here page is what we have given parameter in comstructor, and page fixture will give all playwright methods
        await customerPageFix.navigateToAddCustomerPage()
        //In custom fixtures generally we use mostly used methods, but we dont fill or validate or perform any action in custom fixtures
        await use(customerPageFix)
     },

     //Create fixture for logout page
      logoutPageFix: async({page}, use) =>{
        const logoutPageFix = new LogOut(page)   //here page is what we have given parameter in comstructor
        await logoutPageFix.logOutMethod()
        await use(logoutPageFix)
     }




   })