import { test,expect } from "@playwright/test";

test("Launch the ApplicationFlipKart",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    await expect(page).toHaveURL("https://www.flipkart.com/");
    await page.locator("span.b3wTlE").click();
    await page.locator("input[name='q']:visible").fill("smartphone");

   let suggestions = await page.locator("li.Swx5kP");
   const targetSuggestions = "smartphone"

//get the total count of element displayed when enter smart as autosuggestion in search
 let firstElementText =await suggestions.first().innerText();
 console.log("AllInnerText Are:",await firstElementText);
 let LastElementText = await suggestions.last().innerText();
 console.log("Last Element innerText is:",LastElementText)

//get the total count of element displayed when enter smart as autosuggestion in search
  let count = await suggestions.count();
  expect(count).toBeGreaterThan(0);
  console.log("count of AutoSuggestive search product:",count)

 //capture all the suggestions in the list//
 let captureAllTextContent = await suggestions.allInnerTexts();

 console.log("capture all text input product",await captureAllTextContent)

 if(count>=5){
 let fifthElementfind =suggestions.nth(4).innerText()
 console.log("fifth Elememnt Product is:",await fifthElementfind)
 }else{
  console.log(`fewer than 5 count available,found ${count}`)
 }
 console.log("AllSuggestion(one By one)");
 let isfound = false;
for(let i=0;i<count;i++){
  const text = await suggestions.nth(i).innerText();
  const normalizedText = text.replace(/\s+/g, " ").trim().toLowerCase();
  console.log(`${i + 1}: ${JSON.stringify(text)}`);
if(normalizedText.includes(targetSuggestions)){
   await suggestions.nth(i).click();
   isfound = true;
   break;
  }
}
// 5. Validate the Selection
  expect(isfound, `Suggestion "${targetSuggestions}" was not found`).toBe(true);
  await expect(page).toHaveURL(/smartphone/);
  await expect(page.locator("input[name='q']:visible")).toHaveValue(/smartphone/);


 
});
