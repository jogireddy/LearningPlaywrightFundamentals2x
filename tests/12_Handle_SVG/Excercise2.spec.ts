import { test, expect } from "@playwright/test";

const SimpleMaps = "https://simplemaps.com/svg/country/in";

test.describe("Map Selection", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(SimpleMaps);
    });

test("Generate the list of all states", async ({ page }) => {

    const states = page.locator("//path[contains(@class,'INSK')]");
    const count = await states.count();

    for (let i = 0; i < count; i++) {
        const state = states.nth(i);
        const classState = await state.getAttribute("class");
        if (classState?.includes("INSK")) {
            await state.click();
            break;
        }
    }


    await page.pause();

});
});