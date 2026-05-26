import { test, expect } from "@playwright/test";

test("order food", async ({ page }) => {
  await page.goto("http://localhost:5173/scan/table-1-token-ysdrigq9ki8");
  await page.getByRole("button").filter({ hasText: /^$/ }).nth(1).click();
  await page
    .locator(
      "div:nth-child(5) > .flex.gap-4 > .flex-1 > .flex.items-center.justify-between > .bg-gray-100"
    )
    .click();
  await page.getByRole("link", { name: "รายการที่สั่งทั้งหมด ฿27.5" }).click();
  await page.getByRole("button", { name: "สั่ง 2 รายการ" }).click();
  await page.getByRole("button", { name: "ยืนยัน" }).click();

  await page.goto("http://localhost:5174/login");
  await page.getByText("Admin: admin@restaurant.com").click();
  await page.getByRole("textbox", { name: "Email" }).click();
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("admin@restaurant.com");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByRole("tab", { name: "credit-card Billing" }).click();
  await expect(page.getByText("Table 1Unpaid$")).toBeVisible();
});

test("check self order", async ({ page }) => {
  await page.goto("http://localhost:5173/scan/table-1-token-ysdrigq9ki8");
  await page.getByRole("button").filter({ hasText: /^$/ }).nth(5).click();
  await page.locator(".flex.items-center > button:nth-child(3)").click();
  await page.getByRole("link", { name: "รายการที่สั่งทั้งหมด ฿25" }).click();
  await page.getByRole("button", { name: "สั่ง 2 รายการ" }).click();
  await page.getByRole("button", { name: "ยืนยัน" }).click();
  await page.getByRole("button").nth(1).click();
  await expect(page.getByText("รวม฿25.00")).toBeVisible();
});
