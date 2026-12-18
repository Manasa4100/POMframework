// import { AdminLoginPage } from "../pages/AdminLoginPage";
// import { SupplierPage } from "../pages/SupplierPage";
// import { CustomerPage } from "../pages/CustomerPage";
// import { LogOut } from "../pages/LogOut";
import {test} from '../fixtures/ERPfixtures'
import { SupplierPage } from '../pages/SupplierPage'
//Now, all the above imports are not required as we have created custom fixtures, we just need to import that custom fixture file only\

test.describe('ERP Modules Inventory', ()=>{
    //test supplier module
    test('Validate supplier', async({supplierPageFix})=>{
await supplierPageFix.addSupplier('Rahul', 'Hyd1', 'Ameerpet', 'India', 'QEdge', '9876543210', 'test@gmail.com', '533467', 'this is supplier')
await supplierPageFix.validateNewSupp_in_suppTable()
    })

//test customer module
    test('Validate Customer', async({customerPageFix})=>{
await customerPageFix.addCustomer('Rahul2', 'Hyd2', 'Ameerpet2', 'India', 'QEdgee', '9876543211', 'test2@gmail.com', '533466', 'this is customer')
await customerPageFix.validateNewCust_in_custTable()
    })

})