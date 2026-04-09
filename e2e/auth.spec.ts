import { test, expect } from "@playwright/test";

test("Protected route", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL("/signin");
});

test("Sign up", async ({ page }) => {
  const signUpLink = page.getByRole("link", { name: "Регистрация" });

  const emailInput = page.getByRole("textbox", { name: "E-mail" });
  const passwordInput = page.getByRole("textbox", {
    name: "Пароль",
    exact: true,
  });
  const confirmPasswordInput = page.getByRole("textbox", {
    name: "Повторите пароль",
  });
  const submit = page.getByRole("button", { name: "Зарегистрироваться" });

  const values = {
    email: `test+${Date.now()}@gmail.com`,
    password: "Qwerty+1",
    confirmPassword: "Qwerty+1",
  };

  await page.goto("/");

  await expect(page).toHaveURL("/signin");

  await signUpLink.click();
  await expect(page).toHaveURL("/signup");

  await expect(emailInput).toBeVisible();
  await expect(passwordInput).toBeVisible();
  await expect(confirmPasswordInput).toBeVisible();
  await expect(submit).toBeVisible();

  await submit.click();
  await expect(page).toHaveURL("/signup");

  await expect(emailInput).toBeFocused();
  await expect(emailInput).toHaveAttribute("aria-invalid", "true");
  await expect(passwordInput).toHaveAttribute("aria-invalid", "true");
  await expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");

  await emailInput.fill("test");
  await expect(emailInput).toHaveAttribute("aria-invalid", "true");
  await passwordInput.fill("password");
  await expect(passwordInput).toHaveAttribute("aria-invalid", "false");
  await confirmPasswordInput.fill("password");
  await expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "false");

  await submit.click();

  await expect(emailInput).toBeFocused();
  await emailInput.fill(values.email);

  await submit.click();
  await expect(submit).toBeDisabled();
  await expect(page).toHaveURL("/signup");

  await expect(emailInput).toHaveAttribute("aria-invalid", "false");
  await expect(passwordInput).toHaveAttribute("aria-invalid", "true");
  await expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");

  await passwordInput.clear();
  await passwordInput.fill(values.password);
  await expect(passwordInput).toHaveAttribute("aria-invalid", "false");
  await confirmPasswordInput.clear();
  await confirmPasswordInput.fill(values.confirmPassword);
  await expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "false");

  await submit.click();
  await expect(submit).toBeDisabled();

  await expect(page).not.toHaveURL("/signup");
});
