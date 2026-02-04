import {Given, When, Then} from '@cucumber/cucumber';
import { expect} from '@playwright/test';
import { pageFixture } from "../../hooks/pageFixture";     


Given('User navigates to the application', async function () {
// Write code here that turns the phrase above into concrete actions
   // fixture.logger.info("Navigated to the application")
   await pageFixture.page.goto('https://automationexercise.com/');
});


Given('User click on the login link', async function () {
// Write code here that turns the phrase above into concrete actions
   console.log('User click on the login link');
   await pageFixture.page.locator("a[href*='/login']").click();
});

Given('User enter the username as {string}', async function (username) {
// Write code here that turns the phrase above into concrete actions
console.log('User enter the username');
await pageFixture.page.locator('input[name="email"]').first().fill(username);
});


Given('User enter the password as {string}', async function (password) {
// Write code here that turns the phrase above into concrete actions
   console.log('User enter the password');
   await pageFixture.page.locator('input[name="password"]').fill(password);
});

When('User click on the login button', async function () {
// Write code here that turns the phrase above into concrete actions
console.log('User enter the password');
await pageFixture.page.locator('button[data-qa="login-button"]').click();
});


Then('Login should be success', async function () {
// Write code here that turns the phrase above into concrete actions
const logout = pageFixture.page.locator('a[href="/logout"]');
await expect(logout).toBeVisible();
console.log('Login should be success');
});