import {test} from "../fixtures/ERPfixtures"
import testdata from "../TestData/ERPdata.json"

console.log(testdata.Supplier)
console.log(testdata.Customer)

test.describe('Validate using JSON data', ()=>{
//To access multiple data use looping stmnts
for (const sup of testdata.Supplier) {
    //Write testcase using backtick symbol to identify uniquely
    test(`Validate supplier module ${sup.SupplierName}`, async({supplierPageFix})=>{
        await supplierPageFix.addSupplier(
            sup.SupplierName,
            sup.Address,
            sup.City,
            sup.Country,
            sup.ContactPerson,
            sup.PhoneNumber,
            sup.Email,
            sup.MobileNumber,
            sup.Notes
        )
  await supplierPageFix.validateNewSupp_in_suppTable()
    }) 
}


//To access multiple data use looping stmnts for customer
for (const cus of testdata.Customer) {
    //Write testcase using backtick symbol to identify uniquely
    test(`Validate Customer module ${cus.CustomerName}`, async({customerPageFix})=>{
        await customerPageFix.addCustomer(
            cus.CustomerName,
            cus.Address,
            cus.City,
            cus.Country,
            cus.ContactPerson,
            cus.PhoneNumber,
            cus.Email,
            cus.MobileNumber,
            cus.Notes
        )
  await customerPageFix.validateNewCust_in_custTable()
    }) 
}






})