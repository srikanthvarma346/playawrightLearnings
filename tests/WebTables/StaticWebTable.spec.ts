import { test, expect } from "@playwright/test";

test.beforeEach("Launch the Application", async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/autoplay");
  await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
});

test("Navigate to WebTable Verify the content in it", async ({ page }) => {
  const tables = page.locator("table");
  const tableCount = await tables.count();
  console.log("Table count:", tableCount);
  expect(tableCount).toBeGreaterThan(0);

  const table = tables.first();
  const headers = table.locator("thead th");
  const rows = table.locator("tbody tr");

  // 1 & 2. Row and column counts
  await expect(rows).toHaveCount(4);
  await expect(headers).toHaveCount(5);

  console.log("HeaderCount:", await headers.count());
  console.log("RowCount:", await rows.count());

  // 3. Verify 3rd tbody row (0-based index 2)
  const thirdRowCells = rows.nth(2).locator("td");
  const thirdRowTexts = (await thirdRowCells.allInnerTexts()).map((text) => text.trim());
  console.log("allInnerText content 3rd Row:", thirdRowTexts);
  await expect(thirdRowCells).toHaveText(["Keyboard", "Electronics", "$79", "0", "Out of Stock"]);

  // 4. Read all rows cleanly
  const rowCount = await rows.count();
  const tableData: string[][] = [];
  for (let r = 0; r < rowCount; r++) {
    const cellValues = (await rows.nth(r).locator("td").allInnerTexts()).map((text) => text.trim());
    tableData.push(cellValues);
    console.log(`Row ${r + 1}:`, cellValues);
  }
  expect(tableData).toHaveLength(4);

  // 5. All product names
  const productNames: string[] = tableData.map((row) => row[0]);
  console.log("productsNames:", productNames);
  expect(productNames).toEqual(["Laptop", "Mouse", "Keyboard", "Monitor"]);

  // 6–9. Stock filtering & counts
  const outOfStock: string[] = tableData.filter((row) => row[3] === "0").map((row) => row[0]);
  const inStock: string[] = tableData.filter((row) => row[4] === "In Stock").map((row) => row[0]);

  console.log("OutOfStock item is:", outOfStock);
  console.log("Instock items in Table is:", inStock);

  expect(outOfStock).toEqual(["Keyboard"]);
  expect(inStock).toEqual(["Laptop", "Mouse", "Monitor"]);
  expect(inStock).toHaveLength(3);
  expect(outOfStock).toHaveLength(1);

  // 10. Price of Mouse
  const mouseRow = tableData.find((row) => row[0] === "Mouse");
  const mousePrice = mouseRow?.[2];
  console.log("Mouse product price get in the List:", mousePrice);
  expect(mousePrice).toBe("$29");

  // Helper to parse numeric prices safely
  const parsePrice = (raw: string): number => Number(raw.replace(/[^0-9.]/g, ""));

  // 11. Total price
  const totalPrice = tableData.reduce((sum, row) => sum + parsePrice(row[2]), 0);
  console.log("totalprice price of all the stock items is:", totalPrice);
  expect(totalPrice).toBe(1456);

  // 12. Highest priced product
  let maxPrice = -Infinity;
  let highestPricedProduct = "";

  for (const [name, , priceText] of tableData) {
    const price = parsePrice(priceText);
    if (price > maxPrice) {
      maxPrice = price;
      highestPricedProduct = `${name} (${priceText})`;
    }
  }
  console.log("Highest priced product:", highestPricedProduct);
  expect(highestPricedProduct).toBe("Laptop ($999)");

  // 13. Lowest priced product (consistent spacing)
  let minPrice = Infinity;
  let lowestPricedProduct = "";

  for (const [name, , priceText] of tableData) {
    const price = parsePrice(priceText);
    if (price < minPrice) {
      minPrice = price;
      lowestPricedProduct = `${name} (${priceText})`;
    }
  }
  console.log("lowest price product is:", lowestPricedProduct);
  expect(lowestPricedProduct).toBe("Mouse ($29)");

  // 14. Print products with price greater than $100 → Expected: Laptop, Monitor
  const above100: string[] = tableData
    .filter((row) => parsePrice(row[2]) > 100)
    .map((row) => row[0]);

  console.log("Products with price > $100:", above100.join(", "));
  expect(above100).toEqual(["Laptop", "Monitor"]);
});




  







