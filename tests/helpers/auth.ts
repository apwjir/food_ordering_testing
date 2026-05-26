import { Page } from "@playwright/test";

export async function loginAsAdmin(page: Page) {
  await page.goto("http://localhost:5174/login");
  await page.getByRole("textbox", { name: "Email" }).fill("admin@restaurant.com");
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  // Wait until redirected away from /login
  await page.waitForURL((url) => !url.pathname.includes("/login"));
}
