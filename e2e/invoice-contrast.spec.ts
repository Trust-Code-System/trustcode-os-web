import { readFile } from "node:fs/promises";
import path from "node:path";
import { expect, test } from "@playwright/test";

// Exercise the actual built studio without requiring a production session.
for (const theme of ["light", "dark"] as const) {
  test(`invoice text stays readable in ${theme} mode`, async ({ page }, testInfo) => {
    const html = await readFile(path.join(process.cwd(), "studio-assets/invoice/index.html"), "utf8");
    await page.route("http://invoice.test/", route => route.fulfill({ contentType: "text/html", body: html }));
    await page.addInitScript(value => localStorage.setItem("trustcode-theme", value), theme);
    await page.goto("http://invoice.test/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

    const client = page.locator('input[name="client"]');
    await client.fill("Sekibat Nigeria Ltd");
    await expect(page.locator("#pclient")).toHaveText("Sekibat Nigeria Ltd");
    await expect(client).toBeFocused();
    await expect(client).toHaveCSS("background-color", theme === "dark" ? "rgb(26, 38, 60)" : "rgb(238, 243, 251)");
    await expect(client).toHaveCSS("color", theme === "dark" ? "rgb(237, 242, 252)" : "rgb(16, 28, 53)");
    await expect(page.locator(".sheet")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(page.locator("#pclient")).toHaveCSS("color", "rgb(17, 28, 52)");
    await expect(page.locator(".documenttitle h2")).toHaveCSS("color", "rgb(17, 28, 52)");
    // White lettering on the blue balance block must remain intact.
    await expect(page.locator(".balancevalue")).toHaveCSS("color", "rgb(255, 255, 255)");
    await page.screenshot({ path: testInfo.outputPath(`invoice-${theme}.png`), fullPage: true });

    await page.emulateMedia({ media: "print" });
    await expect(page.locator("#pclient")).toHaveCSS("color", "rgb(17, 28, 52)");
    await expect(page.locator(".balancevalue")).toHaveCSS("color", "rgb(255, 255, 255)");
    await page.screenshot({ path: testInfo.outputPath(`invoice-${theme}-print.png`), fullPage: true });
  });
}
