import { test, expect } from "@playwright/test";

test("manages todo items on the Playwright TodoMVC demo", async ({ page }) => {
  const performedActions = [
    "Navigate to https://demo.playwright.dev/todomvc",
    "Add todo: Buy groceries",
    "Add todo: Finish the report",
    "Add todo: Schedule dentist appointment",
    "Select Buy groceries",
    "Click Clear completed",
  ];

  await page.goto("https://demo.playwright.dev/todomvc");

  const todoInput = page.getByRole("textbox", {
    name: "What needs to be done?",
  });

  for (const todo of [
    "Buy groceries",
    "Finish the report",
    "Schedule dentist appointment",
  ]) {
    await todoInput.fill(todo);
    await todoInput.press("Enter");
  }

  await expect(page.getByText("Buy groceries")).toBeVisible();
  await expect(page.getByText("Finish the report")).toBeVisible();
  await expect(page.getByText("Schedule dentist appointment")).toBeVisible();

  await page
    .getByRole("listitem")
    .filter({ hasText: "Buy groceries" })
    .getByLabel("Toggle Todo")
    .check();

  await expect(page.getByText("2", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Clear completed" }).click();

  await expect(page.getByText("Buy groceries")).toHaveCount(0);
  await expect(page.getByText("Finish the report")).toBeVisible();
  await expect(page.getByText("Schedule dentist appointment")).toBeVisible();

  expect(performedActions).toEqual([
    "Navigate to https://demo.playwright.dev/todomvc",
    "Add todo: Buy groceries",
    "Add todo: Finish the report",
    "Add todo: Schedule dentist appointment",
    "Select Buy groceries",
    "Click Clear completed",
  ]);
});
