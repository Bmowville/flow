import { expect, test } from "@playwright/test";

test("workspace totals follow a saved task through creation, completion and deletion", async ({ page }) => {
  await page.goto("/signin");
  await expect(page.getByLabel("Email")).toHaveValue("ops@signalboard.local");
  await expect(page.getByLabel("Password")).toHaveValue("signalboard");
  await page.getByRole("button", { name: "Open demo workspace" }).click();
  await page.waitForURL("http://127.0.0.1:3100/", { timeout: 30_000 });

  await expect(
    page.getByRole("heading", { name: "Full-stack productivity dashboard" })
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Activity timeline" })).toBeVisible();

  const open = page.getByRole("article", { name: "Open tasks" });
  const before = Number(await open.locator("p").nth(1).innerText());
  const title = "Check totals " + Date.now();
  await page.getByPlaceholder("New task title").fill(title);
  await page.getByPlaceholder("Short detail").fill("Browser test");
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await expect(open.locator("p").nth(1)).toHaveText(String(before + 1));
  await page.getByRole("button", { name: "Complete " + title }).click();
  await expect(open.locator("p").nth(1)).toHaveText(String(before));
  await page.reload();
  await expect(page.getByRole("button", { name: "Reopen " + title })).toBeVisible();
  await page.getByRole("button", { name: "Delete " + title }).click();
  await expect(open).toBeVisible();
  await expect(page.getByText(title, { exact: true })).toHaveCount(0);
});
