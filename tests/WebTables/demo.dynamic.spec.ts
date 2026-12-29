import { test,expect } from "@playwright/test";
test.describe("DynamicTable",()=>{

test.beforeEach("Navigate to Dynamic Table page &first Launch Application",async({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay");
   await expect(page.getByText("Autoplay")).toBeVisible();
   
})
//Verify Chrome CPU load in the table matches the value in the red label
test("TC1:verify the Chrome CPU Load Validiation:",async({page})=>{
   
const dynamicRows = await page.locator("#taskTable tbody tr").all();
await expect(dynamicRows.length).toBeGreaterThan(0);
let cpuLoad =" " ;
for(const row of dynamicRows){
   const processorName = (await row.locator('td').nth(0).innerText()).toLowerCase().trim();
   console.log(processorName)
if(processorName==='chrome'){
  cpuLoad = (await row.locator('td',{hasText:'%'}).innerText()).trim()
 const ExpectedLoad = await page.locator("strong.chrome-cpu").innerText();
 await expect(cpuLoad).toBe(ExpectedLoad);
await expect(cpuLoad,"Ensure extracted value is not empty(itShould be in '%')").toContain('%');

}


    }
    const label = page.locator("strong.chrome-cpu");
    await expect(label).toBeVisible();

    //7. Compare extracted value with label value.
    await expect(label).toContainText(cpuLoad);



})
test("TC2:Firefox Memory usage Validation",async({page})=>{

const TableRows = await page.locator("#taskTable tbody tr").all();


await expect((await TableRows ).length).toBe(4);
await expect((await TableRows).length).toBeGreaterThan(0);
let MemoryUsage = " ";

for(const TRow of TableRows){
 const procName = await TRow.locator('td').nth(0).innerText();
 console.log(procName);
 if(procName ==='Firefox'){
   MemoryUsage =await TRow.locator('td',{hasText:/MB$/}).innerText();
   const ExpectedMemory =await page.locator('strong.firefox-memory').innerText();
   await expect(MemoryUsage).toBe(ExpectedMemory);
   break;
 }

}
 await expect(await MemoryUsage).toContain('MB')
 await expect(MemoryUsage).not.toBe(' ')
 const label = page.locator("strong.firefox-memory");
    await expect(label).toBeVisible();

    //7. Compare extracted value with label value.
     await expect(label).toBeVisible();
    await expect(label).toContainText(MemoryUsage);
    await expect(label).toContainText(MemoryUsage);
 



})
test("Chrome Network Speed Validiation",async({page})=>{
//1. Verify table is loaded.

const table = await page.locator("#taskTable");
await expect(table).toBeVisible();
 const tableRows = await page.locator("#taskTable tbody tr").all();
 expect(tableRows.length).toBe(4);
 
// Find row with process name = Chrome.
 let networkSpeed = ' ';
 for(const row of tableRows){
 const processName = (await row.locator('td').first().innerText()).toLowerCase();
 console.log(await processName);
 if(processName =='chrome'){
  const speedCells = row.locator("td", { hasText: /mbps$/i });
  expect(await speedCells.count(), "Expected exactly 1 'Mbps' cell in the Chrome row").toBe(1);
 networkSpeed = (await speedCells.innerText()).trim();
 await expect(networkSpeed).toContain("Mbps")
expect(networkSpeed).toMatch(/^\d+(\.\d+)?\s*Mbps$/i);;
console.log(await networkSpeed);
 break;
 


 }
 
}

const ExpectedValue = await page.locator("strong.chrome-network").innerText();
 await expect(networkSpeed).toBe(ExpectedValue);
 
const Label = await page.locator("strong.chrome-network");
await expect(Label).toBeVisible();
console.log(await Label);
await expect(networkSpeed).not.toBe(' ');
// Step 7: Compare extracted value with label value
// (Place this at the bottom AFTER `await expect(Label).toBeVisible();`)
const labelText = (await Label.innerText()).trim();
expect(networkSpeed).toBe(labelText);
await expect(Label).toContainText(networkSpeed);
})



})