import {test,expect } from '@playwright/test';    

test("Delete lead updation",async({page})=>{
await page.goto("https://leaftaps.com/opentaps/control/main");

//Enter the username
await page.locator("//input[@id='username']").fill("Demosalesmanager");
//Enter the password
await page.locator("//input[@id='password']").fill("crmsfa");
//Click on login button
await page.locator("//input[@type='submit']").click();
//click on CRM/SFA link
await page.locator("//a[contains(text(),'CRM/SFA')]").click();
//Click on Leads link
await page.locator("//a[text()='Leads']").click();
//Navigate to Find Leads page
await page.locator("//a[text()='Find Leads']").click();
//Search using the existing First Name 'Sindhu' or the unique Company Name 
// 'TestLeaf_Edit', as supported by the search fields.
//const framereference = page.frameLocator("[id='org.opentaps.gwt.common.webapp.webapp]']");
await page.locator("//label[text()='First name:']//following::input[@id = 'ext-gen248']").fill("Vinitha");
//Click on Find Leads button
await page.locator("//button[text()='Find Leads']").click();

//open the matching lead record from the search results
await page.locator("//a[text()='Vinitha']").click();

//click delete 
await page.locator("//a[text()='Delete']").click();

//Navigate to Find Leads page
await page.locator("//a[text()='Find Leads']").click();

await page.locator("//label[text()='First name:']//following::input[@id = 'ext-gen248']").fill("Vinitha");
//Click on Find Leads button
await page.locator("//button[text()='Find Leads']").click();

await expect(page.locator("//div[text()='No records to display']")).toContainText("No records to display");
console.log("Code completed successfully");

})