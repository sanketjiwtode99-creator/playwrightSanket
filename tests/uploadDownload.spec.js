const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test');


async function testExcel(excelPath, valueToChange, changedValue)
{
    
    const workbook = new ExcelJs.Workbook();
    //read file
    await workbook.xlsx.readFile(excelPath);

    //read and select sheet
    const worksheet = workbook.getWorksheet('Sheet1');

    //this line returns the coordinates of value to be changed
    const output = await readExcel(worksheet, valueToChange);

    //loop through row in selected sheet
    const cell = worksheet.getCell(output.row, output.col);
    cell.value = changedValue;
    await workbook.xlsx.writeFile(excelPath);

}

async function getValue(excelPath, rowNum, colNum) 
{
    const workbook = new ExcelJs.Workbook();
    //read file
    await workbook.xlsx.readFile(excelPath);
    //read and select sheet
    const worksheet = workbook.getWorksheet('Sheet1');
    return worksheet.getRow(rowNum).getCell(colNum).value;
}

async function readExcel(worksheet, valueToChange)
{
    let output = {row: -1, col: -1};
worksheet.eachRow((row, rowNumber)=>
    {
        
        //loop through cells
        row.eachCell((cell, colNumber)=>
        {
            console.log(cell.value)
            if(cell.value===valueToChange)
            {
                output.row = rowNumber;
                output.col = colNumber;
            }
        })
    })
    return output;
}

test('uploadDownloadTest', async({page})=>
    {
        const textSearch = "Papaya";
        await page.goto("https://rahulshettyacademy.com/upload-download-test/");

        const downloadPromise = page.waitForEvent('download');
        await page.getByRole('button', {name: 'Download'}).click();
        const download = await downloadPromise;

        //saving file
        await download.saveAs('/Users/sanke/Downloads/downloadedFileExcel.xlsx');
        
        //making changes to excel
        testExcel("/Users/sanke/Downloads/downloadedFileExcel.xlsx", "Spring", "Sanket");

        //uploading excel file
        await page.locator("#fileinput").click();
        await page.locator("#fileinput").setInputFiles("/Users/sanke/Downloads/downloadedFileExcel.xlsx");

        //verifying the changes in UI
        const textLocator=  page.getByText(textSearch);
        const expectedrow =  page.getByRole('row').filter({has: textLocator});
        expect(expectedrow.locator("#cell-5-undefined")).toContainText("Sanket");        
        expect(await download.failure()).toBeNull();

    }
);