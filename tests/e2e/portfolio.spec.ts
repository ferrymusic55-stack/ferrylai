import { expect, test } from "@playwright/test";

test("renders the cinematic portfolio shell", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Ferry / Chunming Lai")).toBeVisible();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await expect(page.getByTestId("gallery-scene")).toBeVisible();
});

test("menu reveals commercial chapter order", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();

  await expect(page.getByText("Origin / Positioning")).toBeVisible();
  await expect(page.getByText("Luxury Ritual")).toBeVisible();
  await expect(page.getByText("Game Worlds")).toBeVisible();
  await expect(page.getByText("Music Production")).toBeVisible();
  await expect(page.getByText("AI Voice")).toBeVisible();
  await expect(page.getByText("IP Growth Engine")).toBeVisible();
});
