import { test, expect, request,Page } from "@playwright/test";
import { loginAsAdmin } from "./helpers/auth";

const BACKEND_URL = "http://localhost:3000";
const CUSTOMER_URL = "http://localhost:5173";

async function getTable1Url(): Promise<string> {
  const ctx = await request.newContext();
  const res = await ctx.get(`${BACKEND_URL}/tables`);
  const tables: { id: number; tableNumber: number; qrCodeToken: string }[] =
    await res.json();
  const table1 = tables.find((t) => t.tableNumber === 1);
  if (!table1) throw new Error("Table 1 not found — did you run the seed?");
  await ctx.dispose();
  return `${CUSTOMER_URL}/scan/${table1.qrCodeToken}`;
}

// Fetch all available menu items from the backend API 
async function getMenuItems(): Promise<{ id: number; name: string }[]> {
  const ctx = await request.newContext();
  const res = await ctx.get(`${BACKEND_URL}/menu`);
  const items: { id: number; name: string; isAvailable: boolean }[] =
    await res.json();
  await ctx.dispose();
  return items.filter((i) => i.isAvailable);
}


async function cleanupTestData() {
  const ctx = await request.newContext();
  await ctx.delete(`${BACKEND_URL}/test/cleanup`);
  await ctx.dispose();
}

// Customer: Place an Order 

test.describe("Customer - Place Order", () => {

  // Clean up before each customer test
  test.beforeEach(async () => {
    await cleanupTestData();
  });

  async function placeAnOrder(page: Page , foodMenu: string, amount: number) {

  const foodCard = page.locator('a').filter({ hasText: foodMenu });
  
  for (let i = 0; i < amount; i++) {
    const addButton = foodCard.locator('button').last();
    await addButton.scrollIntoViewIfNeeded();
    await addButton.click(); 
  }

  const quantityDisplay = foodCard.locator('span.text-sm.font-bold');
  await expect(quantityDisplay).toHaveText(amount.toString());
  
}

  test("customer can add items to cart and submit order", async ({ page }) => {
    const tableUrl = await getTable1Url();
    await page.goto(tableUrl);

    await placeAnOrder(page, "food4", 3);

const cartLink = page.getByRole("link", { name: /รายการที่สั่ง/ });
  await cartLink.click();

  await page.getByRole("button", { name: /สั่ง/ }).click();
  await page.getByRole("button", { name: "ยืนยัน" }).click();

    await expect(page.getByText("สั่งอาหารสำเร็จ")).toBeVisible();
  });

  test("customer can see their current orders after placing", async ({ page }) => {
    const tableUrl = await getTable1Url();
    await page.goto(tableUrl);

    await placeAnOrder(page, "food1", 3);

    const cartLink = page.getByRole("link", { name: /รายการที่สั่ง/ });
  await cartLink.click();

  await page.getByRole("button", { name: /สั่ง/ }).click();
  await page.getByRole("button", { name: "ยืนยัน" }).click();

    // View order history / self-orders
    const historyBtn = page.getByTestId("order-history-button");
    await historyBtn.click();

    // Should see total amount
    await expect(page.getByTestId("order-items")).toContainText("food1 x3");
  });

  test("customer can order every item in the menu", async ({ page }) => {
    const tableUrl = await getTable1Url();
    const menuItems = await getMenuItems();

    for (const menuItem of menuItems) {
      await page.goto(tableUrl);
      await placeAnOrder(page, menuItem.name, 1);
    }

    const cartLink = page.getByRole("link", { name: /รายการที่สั่ง/ });
  await cartLink.click();

  await page.getByRole("button", { name: /สั่ง/ }).click();
  await page.getByRole("button", { name: "ยืนยัน" }).click();

    await expect(page.getByText(/สั่งอาหารสำเร็จ/)).toBeVisible();
  });
});

// Staff: Order Queue 

test.describe("Staff - Order Queue", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
  });

  test("staff can see the orders tab", async ({ page }) => {
    await page.getByRole("tab", { name: /Orders/ }).click();

    await expect(page.locator("body")).toBeVisible();
  });

  test("staff can mark an order as Done", async ({ page }) => {
    await page.getByRole("tab", { name: /Orders/ }).click();

    const doneButton = page.getByRole("button", { name: "Done" }).first();
    await doneButton.click();

    await expect(
      page.locator("span").filter({ hasText: "Done" }).first()
    ).toBeVisible();
  });

  test("staff can see table number on each order", async ({ page }) => {
    await page.getByRole("tab", { name: /Orders/ }).click();

    await expect(page.getByText(/Table \d+/).first()).toBeVisible();
  });
});

// Staff: Billing

test.describe("Staff - Billing", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
  });

  test("staff can navigate to the Billing tab", async ({ page }) => {
    await page.getByRole("tab", { name: /Billing/ }).click();

    await expect(page.getByText(/Table|Unpaid|Paid/i).first()).toBeVisible();
  });

  test("staff can see unpaid bills listed", async ({ page }) => {
    await page.getByRole("tab", { name: /Billing/ }).click();

    await expect(page.getByText(/Unpaid/i).first()).toBeVisible();
  });
});

// ─── Staff: Table Management ──────────────────────────────────────────────────

test.describe("Staff - Table Management", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
  });

  test("staff can see the table management page on load", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Table Management" })
    ).toBeVisible();
  });

  test("staff can open Settings", async ({ page }) => {
    await page.getByText("Settings").click();
    await expect(page.getByRole("textbox", { name: /table number/i })).toBeVisible();
  });

  test("staff can add a new table", async ({ page }) => {
    await page.getByText("Settings").click();

    await page.getByRole("textbox", { name: /table number/i }).fill("99");
    await page.getByRole("textbox", { name: /number of seats/i }).fill("4");
    await page.getByRole("button", { name: "Add Table" }).click();

    await expect(page.getByText("Table 99")).toBeVisible();
  });
});

