import path from 'path'
import {test} from '../fixtures/ERPfixtures'
import { ExeclFileUtil } from '../Utils/ExcelFileUtil'

//read excel file path
let excelFileName = path.join(__dirname, "../TestData/StockERPEx.xlsx")

//declare two variables for sheets- to store sheets data globally - global declaration
let supSheet: any
let cusSheet: any
//as we declared try catch in excel method, here also we need to mention otherwise it wont show that error
try {
   //read supplier data
   supSheet = ExeclFileUtil.getExcelData(excelFileName, "SuppliersSheet")
   //read customer sheet data
   cusSheet = ExeclFileUtil.getExcelData(excelFileName, "CustomersSheet")
   


} catch (error) {
 console.log('Missing excel path')   
}

// console.log(supSheet)
// console.log(cusSheet)


test.describe('ERP Modules inventory', ()=> {
//Call supplier module
for (const data of supSheet) {
    test(`Supplier Module ${data.SupplierName}`, async({supplierPageFix})=>{
    //As we already called navigateToAddSupplierPage() method in fixtures, here we should call addSupplier()method
    await supplierPageFix.addSupplier(data.SupplierName, data.Address, data.City, data.Country,
         data.ContactPerson, data.PhoneNumber, data.Email, data.MobileNumber, data.Notes)
    await supplierPageFix.validateNewSupp_in_suppTable()
        })

}

//Customer test case
//Call customer module
for (const testdata of cusSheet) {
    test(`Customer Module ${testdata.CustomerName}`, async({customerPageFix})=>{
    await customerPageFix.addCustomer(testdata.CustomerName, testdata.Address, testdata.City, testdata.Country,
         testdata.ContactPerson, testdata.PhoneNumber, testdata.Email, testdata.MobileNumber, testdata.Notes)
    await customerPageFix.validateNewCust_in_custTable()
        })

}




})

//As we are doing testcase parametarization, we have to assign parameter in backtick style, but not with string style