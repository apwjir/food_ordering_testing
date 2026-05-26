import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:5174/login");
  await page.getByText("Admin: admin@restaurant.com").click();
  await page.getByRole("textbox", { name: "Email" }).click();
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("admin@restaurant.com");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
});

// setting table
test("add table", async ({ page }) => {
  await page.getByText("Settings").click();
  await page.getByRole("textbox", { name: "Enter table number" }).click();
  await page.getByRole("textbox", { name: "Enter table number" }).fill("11");
  await page.getByRole("textbox", { name: "Enter number of seats" }).click();
  await page.getByRole("textbox", { name: "Enter number of seats" }).fill("5");
  await page.getByRole("button", { name: "Add Table" }).click();
  await expect(page.getByText("Table 11")).toBeVisible();
});

test("edit table", async ({ page }) => {
  await page.getByText("Settings").click();
  await page.locator(".anticon.anticon-edit > svg").first().click();
  await page
    .getByRole("dialog", { name: "Edit Table" })
    .getByPlaceholder("Enter number of seats")
    .click();
  await page
    .getByRole("dialog", { name: "Edit Table" })
    .getByPlaceholder("Enter number of seats")
    .fill("05");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(
    page
      .locator("div")
      .filter({ hasText: /^Table 15 seats • available$/ })
      .nth(2)
  ).toBeVisible();
});

test("delete table", async ({ page }) => {
  await page.getByRole("tab", { name: "setting Settings" }).click();
  await page.locator(".anticon.anticon-delete > svg").first().click();
  await expect(page.getByText(/^Table 1$/)).not.toBeAttached();
});

// manu items

test("add menu", async ({ page }) => {
  await page.goto("http://localhost:5174/login");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("admin@restaurant.com");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByText("Settings").click();
  await page.getByRole("tab", { name: "Menu Items" }).click();
  await page.getByRole("textbox", { name: "e.g. Spaghetti Carbonara" }).click();
  await page
    .getByRole("textbox", { name: "e.g. Spaghetti Carbonara" })
    .fill("new menu");
  await page.getByRole("textbox", { name: "Enter price" }).click();
  await page.getByRole("textbox", { name: "Enter price" }).fill("25");
  // 🔹 เปิด dropdown เลือก category
  await page.locator(".ant-select-selection-item").click();

  // รอ dropdown เปิดจริง
  const dropdown = page.locator(".ant-select-dropdown:visible");

  // 🔹 คลิก option ที่เป็น text NOODLE โดยเลือกตัวแรกใน dropdown ที่เปิดอยู่
  await dropdown
    .locator(".ant-select-item-option-content", { hasText: "NOODLE" })
    .first()
    .click();

  await page
    .getByRole("textbox", { name: "Brief description of the dish" })
    .click();
  await page
    .getByRole("textbox", { name: "Brief description of the dish" })
    .fill("muhaha");
  await page.getByRole("button", { name: "Add Menu Item" }).click();
  await expect(page.getByText("new menu", { exact: true })).toBeVisible();
});

test("edit menu", async ({ page }) => {
  await page.getByText("Settings").click();
  await page.getByRole("tab", { name: "Menu Items" }).click();
  await page
    .locator(
      "div:nth-child(3) > .ant-space.css-dev-only-do-not-override-1k2f2ww.ant-space-vertical > div > .ant-card > .ant-card-body > .ant-row.ant-row-space-between > div:nth-child(2) > .ant-space > div:nth-child(2) > .anticon > svg"
    )
    .first()
    .click();
  await page
    .getByRole("dialog", { name: "Edit Menu Item" })
    .getByPlaceholder("Enter price")
    .click();
  await page
    .getByRole("dialog", { name: "Edit Menu Item" })
    .getByPlaceholder("Enter price")
    .fill("15");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("15 ฿ • RICE")).toBeVisible();
});

// setting staff

test("add staff by password", async ({ page }) => {
  await page.getByText("Settings").click();
  await page
    .locator("div")
    .filter({ hasText: /^Staff$/ })
    .first()
    .click();
  await page.getByRole("textbox", { name: "Enter username" }).click();
  await page.getByRole("textbox", { name: "Enter username" }).fill("test1");
  await page.getByRole("textbox", { name: "Enter email address" }).click();
  await page
    .getByRole("textbox", { name: "Enter email address" })
    .fill("test1@gmail.com");
  await page.getByRole("textbox", { name: "Enter password" }).click();
  await page.getByRole("textbox", { name: "Enter password" }).fill("test123");
  await page.getByRole("button", { name: "Add Staff" }).click();
  await expect(page.getByText("test1", { exact: true })).toBeVisible();
});

test("add staff by email", async ({ page }) => {
  await page.getByText("Settings").click();
  await page
    .locator("div")
    .filter({ hasText: /^Staff$/ })
    .first()
    .click();
  await page
    .getByRole("textbox", { name: "Enter their email address" })
    .click();
  await page
    .getByRole("textbox", { name: "Enter their email address" })
    .fill("testmail@gmail.com");
  await page.getByRole("button", { name: "Add Internship Staff" }).click();
  await expect(page.getByText("testmail@gmail.com")).toBeVisible();
});
