import { test, expect } from "@playwright/test";

const loginUrl = "https://practicetestautomation.com/practice-test-login/";
const successPath = "/logged-in-successfully/";

test.use({ trace: "retain-on-failure" });

test.beforeEach(async ({ page }) => {
  await page.goto(loginUrl);

  await expect(page.getByLabel("Username")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
});

test("TC-001: logs in with valid credentials", async ({ page }) => {
  await page.getByLabel("Username").fill("student");
  await page.getByLabel("Password").fill("Password123");
  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page).toHaveURL((url) => new URL(url).pathname === successPath);
  await expect(
    page.getByText(/Congratulations|successfully logged in/i)
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
});

test("TC-002: rejects an invalid username", async ({ page }) => {
  await page.getByLabel("Username").fill("incorrectUser");
  await page.getByLabel("Password").fill("Password123");
  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.locator("#error")).toHaveText("Your username is invalid!");
  await expect(page).not.toHaveURL((url) => new URL(url).pathname === successPath);
});

test("TC-003: rejects an invalid password", async ({ page }) => {
  await page.getByLabel("Username").fill("student");
  await page.getByLabel("Password").fill("incorrectPassword");
  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.locator("#error")).toHaveText("Your password is invalid!");
  await expect(page).not.toHaveURL((url) => new URL(url).pathname === successPath);
});
