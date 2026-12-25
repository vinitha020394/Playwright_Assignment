import test, { expect } from '@playwright/test';    

test("Edit lead updation",async({page})=>{test.setTimeout(90000);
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
await page.locator("//label[text()='First name:']//following::input[@id = 'ext-gen248']").fill("Sindhu");
await page.locator("//input[@id='ext-gen250']").fill("Automation");
//Click on Find Leads button
await page.locator("//button[text()='Find Leads']").click();

//open the matching lead record from the search results
await page.locator("//a[text()='10176']").click();

//Click on Edit button
await page.locator("//a[text()='Edit']").click();

//update the Company Name to 'TestLeaf_Edit_Updated', first name, lastname and click on Update button
await page.locator("//input[@id='updateLeadForm_companyName']").fill("TestLeaf_Edit_Updated");
await page.locator("//input[@id='updateLeadForm_firstName']").fill("SindhuQA");
await page.locator("//input[@id='updateLeadForm_lastName']").fill("AutomationUpdated");

//change source to partner      
await page.locator("//select[@id='addDataSourceForm_dataSourceId']").selectOption({value:"LEAD_PARTNER"});
await page.locator("//input[@value='Update']").click();

// //update phone number
// await page.locator("//form[@name='deleteContactMechForm1']//following::img[@alt='Update']").waitFor({state:'visible'});
// await page.locator("//form[@name='deleteContactMechForm1']//following::img[@alt='Update']").click();
// await page.locator("//input[@name='contactNumber']").fill("9876501234");
// await page.locator("//a[text()='Save']").click();

// //Update email id
// await page.locator("//form[@name='deleteContactMechForm0']//following-sibling::a/img[@alt='Update']").click();
// await page.locator("//input[@id='emailAddress']").fill("sindhu.updated@testleaf.com");
// await page.locator("//a[text()='Save']").click();

//verify the updated lead details

const companyName = await page.locator("//span[@id='viewLead_companyName_sp']").textContent();
expect(companyName).toContain('TestLeaf_Edit_Updated (10176)');

const firstName = await page.locator("//span[@id='viewLead_firstName_sp']").textContent();
expect(firstName).toContain('SindhuQA');

const lastName = await page.locator("//span[@id='viewLead_lastName_sp']").textContent();
expect(lastName).toContain('AutomationUpdated');

const source = await page.locator("//span[@id='viewLead_dataSources_sp']").textContent();
expect(source).toContain('Employee');

const industry = await page.locator("//span[@id='viewLead_industryEnumId_sp']").textContent();
expect(industry).toContain('Computer Software');

// const phonenumber = await page.locator("//div[contains(text(),'9876501234')]").textContent();
// expect(phonenumber).("9876501234");

await expect(page.locator("//div[contains(text(),'9876501234')]")).toContainText("9876501234");

const email = await page.locator("//a[text()='sindhu.updated@testleaf.com']").textContent();
expect(email).toContain('sindhu.updated@testleaf.com');
console.log("code passed");

})