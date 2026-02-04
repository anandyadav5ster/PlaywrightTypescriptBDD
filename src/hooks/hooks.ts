import { Before, After, AfterAll, BeforeAll} from '@cucumber/cucumber';
import { Browser,chromium ,Page } from '@playwright/test'
import { pageFixture } from './pageFixture';

let browser: Browser;
let page: Page;

// --- Hooks for Setup and Teardown ---
BeforeAll(async function () {
  // Launch browser once for all scenarios
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
  pageFixture.page = page;
});

AfterAll(async function () {
  // Close browser after all scenarios are done
   await pageFixture.page.close();
  await browser.close();
 
});

// Before(async function () {
//   // Create a new fresh context/page for every scenario to ensure isolation
//   const context = await browser.newContext();
//   page = await context.newPage();
// });

// After(async function () {
//   // Close the page after each scenario to free up resources
//   await pageFixture.page.close();
// });