// tests/accessibility.spec.js
import { test ,expect} from '@playwright/test';
import AxeBuilder  from '@axe-core/playwright';
import analyze  from '@axe-core/playwright';

test.describe("Testing accesibility test for sauce demo page",{tag:"@Access"}, async ()=>{
  
  test("Test for whole page", async ({page})=>{

    await page.goto("https://www.saucedemo.com/")

    const accessResult= await new AxeBuilder({page}).analyze()
    await expect(accessResult.violations).toEqual([])


  })

  test.only("Testing one element on page",async ({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.locator('#login_credentials').waitFor()
    const eleResult= await new AxeBuilder({page}).include('#login_credentials')
    .analyze()

    await expect(eleResult.violations).toEqual([])

  })

})


