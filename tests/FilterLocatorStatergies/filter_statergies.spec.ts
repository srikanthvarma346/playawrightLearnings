import { test,expect} from "@playwright/test";
//hooks ==> run before each Test
//before Each test the browser will be open first...
test.beforeEach(async({page})=>{
await page.goto('https://sdetqa.vercel.app/filters_practice');

})
//hooks ==> run After each Test
//After All test the browser will be closed ...
test.afterEach('closeWindow',async({page})=>{
    await page.close();
})

test("1.verify add to cart for product2",async({page})=>{
//verify product2 add to cart
// const Addproduct2 =page.getByRole("listitem").filter({hasText:'Product 2'});
// await expect(Addproduct2).toBeVisible();
// const AddToCartbutton =Addproduct2.getByRole('button',{name:'Add to cart'});
// await expect( AddToCartbutton).toBeVisible();
// await AddToCartbutton.click();
const ButtonRole =page.getByRole('listitem').filter({hasText:'Product 1'}).getByRole('button',{name:'Add to cart'});
await expect(ButtonRole).toBeVisible();
 

})
test("2.verify count of items not having OutOfStock",async({page})=>{
const inStockItems =page.locator(".card").nth(1).getByRole('listitem').filter({hasNotText:"Out of stock"});
//verify the count(3)
await expect(inStockItems).toHaveCount(3)
//console.log(await inStockItems.innerText());
})
test("3.Verify count of  items having OutOfStock",async({page})=>{
const outStockitems =page.locator(".card").nth(1)//find second card element using css selector//
.getByRole('listitem').filter({hasText:"Out of stock"});
//verify the count(2)
await expect(outStockitems).toHaveCount(2)
//console.log(await inStockitems.innerText());
})

test("4.find item in stock",async({page})=>{
const inStockitemlist =page.getByRole("listitem").filter({hasText:"In stock"}); 
//expected count of inStock item is 3
await expect(inStockitemlist).toHaveCount(3);   
//print the InStockItems
//console.log(await inStockitemlist.innerText());

});
//verify the testid by using getTestid()...
test("5.verify the test id of the elements ",async({page})=>{
//verify the testid     
const apple =page.getByTestId("apple")
const orange =page.getByTestId("orange");
const  kiwi =page.getByTestId("kiwi");

//to check element is visible or not ....
await expect(apple).toBeVisible();
await expect(orange).toBeVisible();
await expect(kiwi).toBeVisible();

// to check the element text .....
//to containText()=>using the partial value to check the text of element...
//to HaveText()=>using the exact value to check the text of element...

await expect(apple).toContainText('apple');
await expect(orange).toContainText('orange');
await expect(kiwi).toContainText('kiwi');
//print the fruit items ...//
console.log(await apple.innerText())
console.log(await orange.innerText())
console.log(await kiwi.innerText())
})
//count all elements with test id's...
//here we use methods first(),last(),nth()...
test("6.verify the no.of.data-test-id elements present in card...",async({page})=>{
const getTest_Id_count = page.locator('[data-testid]');
const firstelement = getTest_Id_count.first();
const lastelement = getTest_Id_count.last();
const nthElement =  getTest_Id_count.nth(3);

console.log("get items based on given reference:",await firstelement.innerText(),await lastelement.innerText(),await nthElement.innerText());
//verify the count of fruits...
await expect(getTest_Id_count).toHaveCount(5);




})
//chaining filters()...//

test('7."find say good bye" for john',async({page})=>{
const saygoodbyeButton =await page.getByRole('listitem').filter({hasText:"👤 John"}).getByRole('button',{name:"Say goodbye"});

await expect(saygoodbyeButton).toBeVisible();
await expect(saygoodbyeButton).toHaveText("Say goodbye");
await saygoodbyeButton.click();

})
test('8."find say good bye" for Mary',async({page})=>{
const saygoodbyeButton=page.getByRole("listitem").filter({hasText:'👤 Mary'}).getByRole('button',{name:'Say goodbye'});
await expect(saygoodbyeButton).toBeVisible();
await expect(saygoodbyeButton).toHaveText("Say goodbye");
await saygoodbyeButton.click();


})
//find scubscribe button with multiple condiations...

test("9.find scubscribe button with multiple condiations...",async({page})=>{
const subscribeButton =page.getByRole("button").and(page.getByTitle("Subscribe",{exact:true}));
console.log("subscribe button count is :",await subscribeButton.count());
//await expect(subscribeButton).toBeVisible();
await expect(subscribeButton.first()).toBeVisible();
await expect(subscribeButton.last()).toBeVisible();
await expect(subscribeButton).toHaveCount(2);

})
test("10.find details for done Task..",async({page})=>{
   const donetasks = page.getByRole('listitem').filter({hasText:"done"}).getByRole('button',{name:'details'});
   await expect(donetasks).toHaveCount(2);
   await expect(donetasks.first()).toBeVisible();


})
test("11.verify instock and out Stock items in the page",async({page})=>{
const inStockitemlist =page.getByRole("listitem").filter({hasText:"In stock"}); 
//expected count of inStock item is 3
await expect(inStockitemlist).toHaveCount(3);   

const outStockitems =page.locator(".card").nth(1)//find second card element using css selector//
.getByRole('listitem').filter({hasText:"Out of stock"});
//verify the count(2)
await expect(outStockitems).toHaveCount(2) 





})
test("12.Verify the unscribe button text..",async({page})=>{

    const unscribeButton =page.getByRole("button").and(page.getByTitle("Unsubscribe",{exact:true}));
   await expect(unscribeButton).toBeVisible();
   await expect(unscribeButton).toHaveCount(1);
   console.log("Caputure the Button Text:",await unscribeButton.innerText())

})
test('14.Find "details" buttons for done tasks',async({page})=>{
   const doneTaskButton= page.getByRole("listitem").filter({hasText:'done'}).getByRole("button",{name:'details'});
   //await expect(doneTaskButton).toBeVisible();
   await expect(doneTaskButton).toHaveCount(2);
   console.log(await doneTaskButton.count());





})
test('15.Find "details" button for pendingtasks',async({page})=>{
const pendingDetailsButton =page.getByRole('listitem').filter({hasText:'pending'}).getByRole('button',{name:'details'});
await expect(pendingDetailsButton).toHaveCount(1);
console.log("count of pending tasks is:",await pendingDetailsButton.count());



})
test('16.Count tasks with "done" status',async({page})=>{
const donebuttoncount =page.getByRole('listitem').filter({hasText:'done'}).getByRole('button',{name:'details'});
await expect(donebuttoncount).toHaveCount(2)
console.log("count of doneButton is:",await donebuttoncount.count())


})
test('17.Find tasks not marked "done"',async({page})=>{
    

const pendingTask =page.getByRole('listitem').filter({hasText:'pending'});
await expect(pendingTask).toBeVisible();
const waitingTask =page.getByRole('listitem').filter({hasText:'waiting'});
await expect(waitingTask).toBeVisible();

const result = pendingTask.or(waitingTask);
await expect(result).toHaveCount(2);
console.log("total count of Task are not marked done is:",await result.count())


})
test("18.Verify Product 2 button ",async({page})=>{
const product2_AddToCartButton =page.getByRole('listitem').filter({hasText:'Product 2'}).getByRole('button',{name:'Add to cart'});
await expect(product2_AddToCartButton).toBeVisible();
await product2_AddToCartButton.click();
console.log(await product2_AddToCartButton.innerText());


})
test('19.Verify stock status counts',async({page})=>{
    const instockStatus = page.getByRole('listitem').filter({hasText:'In stock'});
    await expect(instockStatus).toHaveCount(3);
      console.log("total count of 'instocks'",await instockStatus.count())

    const outstockStatus = page.getByRole('listitem').filter({hasText:'Out of stock'});
    await expect(outstockStatus).toHaveCount(2);
    console.log("total count of 'out stocks'",await outstockStatus.count())

  const totalstocks = instockStatus.or(outstockStatus);
  console.log("total count of 'All in and out    stocks'",await totalstocks.count())




})


