import { test, expect } from '@playwright/test';

const pageurl = 'https://sdetqa.vercel.app/autoplay';

test.beforeEach('Web Table with CRUD Validation', async ({ page }) => {
  await page.goto(pageurl);
});

test('Verify Application is Launch', async ({ page }) => {
  await expect(page).toHaveURL(pageurl);
  await(page.getByText("AutoPlay"),{expect:true});
});
test("verify the 'CRUDWebTable'",async({page})=>{
const webtable = await page.locator('table').nth(1);
await expect(webtable).toBeVisible();

const tableheader = webtable.locator("thead th");
await expect(tableheader).toHaveText(['#', 'Name', 'Role', 'Action']);
//verify name input field And enter name into it...
let NameInputField = page.getByPlaceholder("Name");
await expect(NameInputField).toBeVisible();
await NameInputField.isEnabled();

//verify Role input field And enter name into it...
let RoleInputField = page.getByPlaceholder("Role");
await expect(RoleInputField).toBeVisible();
await RoleInputField.isEnabled();

//verify the loginbutton is visible 
let loginButton =page.getByRole('button',{name:'Add'});
await expect(loginButton).toBeVisible();
await loginButton.isEnabled();

//verify the DynamicAddButton is visible...
let DynamicButton = page.getByRole('button',{name:' Dynamic'});
await expect(DynamicButton).toBeVisible();

//verify the search field is visible ...
let SearchField = page.getByPlaceholder('Search table...');
await expect(SearchField).toBeVisible();
await SearchField.isEnabled();
//await SearchField.fill("Designer");

//4. Verify the default table data
const TableRow = webtable.locator('tbody tr');
const TableCount = await TableRow.count();
console.log("count is:",await TableCount)
const tabledata:string[][]=[]
for(let i=0;i<TableCount;i++){
const cells = TableRow.nth(i).locator('td');
const id = (await cells.nth(0).innerText()).trim();
const name = (await cells.nth(1).innerText()).trim();
const role = (await cells.nth(2).innerText()).trim();
await tabledata.push([id,name,role]);
console.log(`Rows${i+1}`,id,name,role)
}

expect(tabledata).toEqual([['1', 'Alice', 'Engineer'],['2', 'Bob', 'Designer'],]);

//5. Enter Sam Tester as Name and QALead as Role. Click Add.
await NameInputField.fill("SamTester")
await RoleInputField.fill("QALead")
await loginButton.click();
const rowCount = await TableRow.count();
console.log("Add Data into Table:",await rowCount)
expect(rowCount).toBe(3);
let UpdatedTable:string[][]=[];
for(let i=0;i<rowCount;i++){
const cellData = TableRow.nth(i).locator('td');
const row = [ (await cellData.nth(0).innerText()).trim(),
  (await cellData.nth(1).innerText()).trim(), 
  (await cellData.nth(2).innerText()).trim()];
await UpdatedTable.push(row);
console.log(`Row${i+1}`,row);

}
expect(UpdatedTable).toEqual([['1', 'Alice', 'Engineer'], ['2', 'Bob', 'Designer'], ['3','SamTester','QALead']]);
//7. Search for Alice in the search box.
const SearchAlice = await SearchField.fill("Alice");
const AliceRow = TableRow.filter({hasText:'Alice'});
const otherRow = TableRow.filter({hasNotText:'Alice'});

await expect(AliceRow).toHaveCount(1);
await expect(AliceRow).toBeVisible();
await expect(AliceRow.first()).toContainText('Alice');
const OtherCount =await otherRow.count();
for(let i=0;i<OtherCount;i++){
  await expect(otherRow.nth(i)).toBeHidden();

}
//8. Clear the search box.
await SearchField.clear();
  await expect(SearchField).toHaveValue('');
  await expect(TableRow).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await expect(TableRow.nth(i)).toBeVisible();
  }
 
 });