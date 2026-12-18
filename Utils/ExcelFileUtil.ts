import Xlsx from 'xlsx'

export class ExeclFileUtil{
    //Write method for excel
       public static getExcelData(ExcelPath: string, SheetName: string){
try {
     //get workbook from file
        const workbook = Xlsx.readFile(ExcelPath)
        //get sheets from workbook
        const sheet = workbook.Sheets[SheetName]  //we are defining in square braces, it can read any sheet from workbook
        //convert all sheet data into json format as it can't read data in excel format
        const jsonData = Xlsx.utils.sheet_to_json(sheet)
        return jsonData
} catch (error) {
//  console.log(error)   
 console.log('Unable to find excel file')   

}
       
       }
}