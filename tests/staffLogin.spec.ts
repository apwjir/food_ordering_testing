import { test, expect } from "@playwright/test";

// login
test("login with email password", async ({ page }) => {
  await page.goto("http://localhost:5174/login");

  await page.getByRole("textbox", { name: "Email" }).click();
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("admin@restaurant.com");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(
    page.getByRole("heading", { name: "Table Management" })
  ).toBeVisible();
});

test("login fail with incorrect account", async ({ page }) => {
  await page.goto("http://localhost:5174/login");

  await page.getByRole("textbox", { name: "Email" }).click();
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("notStaff@restaurant.com");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();

  await expect(
    page.getByRole("heading", { name: "Welcome Back" })
  ).toBeVisible();
});

// test("login with google", async ({ page }) => {
//   await page.goto("http://localhost:5174/login");

//   await page.getByRole("textbox", { name: "Email" }).click();
//   await page
//     .getByRole("textbox", { name: "Email" })
//     .fill("admin@restaurant.com");
//   await page.getByRole("textbox", { name: "Password" }).click();
//   await page.getByRole("textbox", { name: "Password" }).fill("admin123");
//   await page.getByRole("button", { name: "Sign In" }).click();

//   await expect(
//     page.getByRole("heading", { name: "Table Management" })
//   ).toBeVisible();
// });

// test("fail to login with not existed email", async ({ page }) => {
//   await page.goto("http://localhost:5174/login");

//   await page.getByRole("textbox", { name: "Email" }).click();
//   await page
//     .getByRole("textbox", { name: "Email" })
//     .fill("admin@restaurant.com");
//   await page.getByRole("textbox", { name: "Password" }).click();
//   await page.getByRole("textbox", { name: "Password" }).fill("admin123");
//   await page.getByRole("button", { name: "Sign In" }).click();

//   await expect(
//     page.getByRole("heading", { name: "Table Management" })
//   ).toBeVisible();
// });

// Orders

test("changing status", async ({ page }) => {
  await page.goto("http://localhost:5174/login");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("admin@restaurant.com");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByRole("tab", { name: "file-text Orders" }).click();
  await page.getByRole("button", { name: "Done" }).first().click();
  await expect(
    page.locator("span").filter({ hasText: "Done" }).nth(1)
  ).toBeVisible();
});
