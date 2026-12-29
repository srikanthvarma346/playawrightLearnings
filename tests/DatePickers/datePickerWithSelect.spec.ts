import { test, expect, Page } from '@playwright/test';

async function selectDate(
  page: Page,
  targetYear: string,
  targetMonth: string,
  targetDay: string
) {
  await page.getByRole('combobox', { name: 'Select year' }).selectOption(targetYear);
  await page.getByRole('combobox', { name: 'Select month' }).selectOption(targetMonth);
  await page.getByRole('link', { name: targetDay, exact: true }).click();
}

test('DatePickerWithSelect', async ({ page }) => {
  await page.goto('https://sdetqa.vercel.app/autoplay');
  await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay');

  const dateInput = page.locator('#datepicker2');
  await dateInput.click();

  const targetYear = '2027';
  const targetMonth = 'Dec'; // Options in the snapshot are "Jan"–"Dec"
  const targetDay = '12';

  await selectDate(page, targetYear, targetMonth, targetDay);
  await expect(dateInput).toHaveValue('12/12/2027');
});
