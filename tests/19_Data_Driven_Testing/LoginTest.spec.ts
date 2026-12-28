import {test, expect}  from '@playwright/test';
import loginData from './test-data/Login.json';

test("login with valid user name" , async({page}) => {

await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
await page.pause();
await page.getByLabel("email").fill(loginData.validUser.email);
await page.getByLabel("password").fill(loginData.validUser.password);
await page.getByRole("button", {name : "login"}).click();
await page.pause();
});