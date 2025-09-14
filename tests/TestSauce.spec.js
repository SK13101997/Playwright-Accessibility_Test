import {test,expect} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import { ProductPage } from '../Pages/ProductPage'
/*

import path from 'path';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const URL = process.env.baseUrl 
const username = process.env.user 
const password = process.env.pass */

test("Testing poduct ",{tag:"@smoke"}, async function({page}){


const loginPage=new LoginPage(page)
const productPage=new ProductPage(page)


await loginPage.fillDetail ("standard_user","secret_sauce")
await page.context().storageState({ path: 'auth.json' });


await productPage.addProduct("Sauce Labs Backpack", "$29.99");

//await expect(productPage.CartItem).toHaveText("sauce Labs Backpack")

})

