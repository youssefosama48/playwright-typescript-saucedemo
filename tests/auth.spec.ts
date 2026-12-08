import { test, expect } from "@playwright/test";
import { users, loginErrors } from "../data/users";
import { login } from "./helpers";

test.describe("E2E-601 Authentication", () => {
  test("standard user logs in successfully", async ({ page }) => {
    await login(page, users.standard);
    await expect(page.getByTestId("title")).toHaveText("Products");
    await expect(page.getByTestId("inventory-list")).toBeVisible();
  });

  test("locked out user is rejected", async ({ page }) => {
    await login(page, users.lockedOut);
    await expect(page.getByTestId("error")).toHaveText(loginErrors.lockedOut);
    await expect(page.getByTestId("inventory-list")).toBeHidden();
  });

  test("invalid password shows error", async ({ page }) => {
    await login(page, users.invalidPassword);
    await expect(page.getByTestId("error")).toHaveText(
      loginErrors.invalidCredentials,
    );
  });

  test("missing username shows required error", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("password").fill(users.standard.password);
    await page.getByTestId("login-button").click();
    await expect(page.getByTestId("error")).toHaveText(
      loginErrors.usernameRequired,
    );
  });

  test("missing password shows required error", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("username").fill(users.standard.username);
    await page.getByTestId("login-button").click();
    await expect(page.getByTestId("error")).toHaveText(
      loginErrors.passwordRequired,
    );
  });

  test("logout returns to login page", async ({ page }) => {
    await login(page, users.standard);
    await page.getByRole("button", { name: "Open Menu" }).click();
    await page.getByTestId("logout-sidebar-link").click();
    await expect(page.getByTestId("login-button")).toBeVisible();
    await expect(page.getByTestId("inventory-list")).toBeHidden();
  });
});
