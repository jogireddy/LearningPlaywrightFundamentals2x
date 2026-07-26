import { test, expect, Locator } from '@playwright/test';

const URL = 'https://www.flipkart.com/search'

test.describe('Flipkart Seach via the SVG', () => {

    test.beforeEach(async ({ page }) => {
        console.log("launching flipkart")
        await page.goto(URL);
    })

    test('TC#1 @smoke ', async ({ page }) => {

        // step 1 : Search for "macmini"
        await page.locator('input[name="q"]').fill("macmini");
        //await page.getByTitle('Search for products, brands and more').fill('macmini');
        const svgElements: Locator = page.locator('svg');
        await svgElements.first().click();

        //Step2 : locate all the product titels
        const titleResults: Locator = page.locator("//div[contains(@data-id,'CPU') or contains(@data-id,'ACC') or contains(@data-id,'COM') or contains(@data-id,'MP')]/div/a[2]");

        //Step 3 : Locate all the Product prices

        const count: number = await titleResults.count();
        for (let i = 0; i < count; i++) {
            const title: string | null = await titleResults.nth(i).textContent();
            console.log(title);
        }
        const priceResults = page.locator("//div[@class='hZ3P6w']");
        const count1: number = await priceResults.count();
        console.log("Total number of prices found: " + count1);

        let cheapestPrice: number = Number.MAX_VALUE;
        let cheapestProduct: string | null = ""
        for (let i = 0; i < count1; i++) {
            const title = await titleResults.nth(i).textContent();
            const priceText = await priceResults.nth(i).textContent();

            if (priceText) {
                const price = Number(
                    priceText
                        .replace("₹", "")
                        .replace(/,/g, "")
                );

                if (price < cheapestPrice) {
                    cheapestPrice = price;
                    cheapestProduct = title ?? "";

                }

            }

        }

        console.log("---------------------------------------");
        console.log(`Cheapest Product : ${cheapestProduct}`);
        console.log(`Cheapest Price   : ₹${cheapestPrice}`);
        console.log("---------------------------------------");
        await page.pause();

    });


});