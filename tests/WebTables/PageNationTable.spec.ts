import {test,expect } from '@playwright/test';
import fs from 'fs';
test("Extracting the data from Table",async({page})=>{
    const filepath = './tests/WebTables/testdata.txt';
    //clear the file if it already exist from the previous run//
   if(fs.existsSync(filepath)){
    fs.unlinkSync(filepath);
   }

    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

   const tableRowLocator = page.locator("#example tbody tr");
   //const nextButton = page.getByText('»');
   const NextButtonLocator = page.getByRole('link',{name:'Next'});

//    if(tableRowLocator.all.length!==0){
//     //put every thing inside this 'if block' if no rows are available...
 

   let pagecount =1;
   let hasNextPage = true;
   while(hasNextPage){
   //wait for the tables row should be visible on the current page//
   await tableRowLocator.locator('td').first().waitFor({state:'visible'});
   console.log("Pagecount is:",pagecount)
   //extracting data fromall the rows 
   const rows = await tableRowLocator.all();
   let pageDataString = `---page ${pagecount}`;
   for(const row of rows ){
    //we extract all the text content in the Table and stored in cells
   const cells = await row.locator('td').allTextContents()
   if(cells.length>0){
        console.log(cells)
        pageDataString+= cells.join(' , ') +'\n';//it will join the cell data by 'comma' or 'Tab Delimeter'
       // console.log(pageDataString);
        

   }
    

   }
    fs.appendFileSync(filepath,pageDataString);

  // check the "NextButton" visiblity and Enable before clecking on it...
   if(await NextButtonLocator.isVisible() && await NextButtonLocator.isEnabled() ){

    await NextButtonLocator.click()
    pagecount++;
    await page.waitForTimeout(2000);
   }else{
    console.log("Reached the End Page......")
    hasNextPage = false;
   }




   }


 

//}



})




