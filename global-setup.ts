import { request } from "@playwright/test";

const BACKEND_URL = "http://localhost:3000";

/**
 * Playwright Global Setup — runs once before the entire test suite.
 * Calls DELETE /test/cleanup to reset all orders, bills, and sessions.
 */
export default async function globalSetup() {
  console.log("\n🧹 Cleaning up test data via API...");

  const ctx = await request.newContext();
  const res = await ctx.delete(`${BACKEND_URL}/test/cleanup`);

  if (!res.ok()) {
    console.warn(`⚠️  Cleanup returned ${res.status()} — tests may use stale data`);
  } else {
    const data = await res.json();
    console.log(`✅ Deleted: ${data.deleted.orders} orders, ${data.deleted.bills} bills, ${data.deleted.sessions} sessions\n`);
  }

  await ctx.dispose();
}
