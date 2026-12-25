import { test,expect} from '@playwright/test';

test ("To automate salesfoce login with valid credentials", async({ page }) => {
    await page.goto("https://login.salesforce.com/");

    // Enter valid username
    await expect(page.getByRole('textbox',{name:"Email"})).toBeVisible();
    await page.getByRole('textbox',{name:"Email"}).fill("vinitha020394@gmail.com");

   //Click Login button
    await page.getByText("Continue").click();
   // Enter valid password
    await expect(page.getByRole('textbox',{name:"Password for vinitha020394@gmail.com"})).toBeVisible();
    await page.getByRole('textbox',{name:"Password for vinitha020394@gmail.com"}).fill("Salesv123@");

    //Click Login button
    await page.getByText("Log In",{exact:true}).click();
    await page.waitForTimeout(10000);
    await page.getByRole('button',{name:"Verify"}).click();
    await page.waitForTimeout(5000);
}
)

test ("To automate salesfoce login with Invalid credentials", async({ page }) => {
    await page.goto("https://login.salesforce.com/");

    // Enter valid username
    await expect(page.getByRole('textbox',{name:"Email"})).toBeVisible();
    await page.getByRole('textbox',{name:"Email"}).fill("vinitha020394@gmail.com");

   //Click Login button
    await page.getByText("Continue").click();
   // Enter valid password
    await expect(page.getByRole('textbox',{name:"Password for vinitha020394@gmail.com"})).toBeVisible();
    await page.getByRole('textbox',{name:"Password for vinitha020394@gmail.com"}).fill("Salesvv123@");

    //Click Login button
    await page.getByText("Log In",{exact:true}).click();
    await page.waitForTimeout(10000);
    await page.getByRole('button',{name:"Verify"}).click();
    await page.waitForTimeout(5000);
}
)