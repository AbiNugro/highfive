import { expect, test, type Page } from "@playwright/test";

const loginResponse = {
  recipient: {
    id: "recipient-test-id",
    username: "test-friend",
    displayName: "Test Friend",
  },
  messages: [],
};

async function openLoggedOutHome(page: Page) {
  await page.route("**/api/auth/session", async (route) => {
    await route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({ error: "unauthorized" }),
    });
  });

  await page.goto("/");
  await expect(page.getByTestId("login-scene")).toBeVisible();
}

async function logIn(page: Page) {
  await page.route("**/api/auth/login", async (route) => {
    expect(route.request().method()).toBe("POST");
    expect(route.request().postDataJSON()).toEqual({
      username: "test-friend",
      password: "secret-word",
    });

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(loginResponse),
    });
  });

  await page.locator("#memory-name").fill("test-friend");
  await page.locator("#memory-code").fill("secret-word");
  await page.getByRole("button", { name: "Let me in" }).click();
  await expect(page.getByTestId("login-scene")).toBeHidden();
}

test("See our memories opens the finale without credentials", async ({ page }) => {
  await openLoggedOutHome(page);

  await expect(page.locator("#memory-name")).toHaveValue("");
  await expect(page.locator("#memory-code")).toHaveValue("");
  await page.getByRole("button", { name: "See our memories" }).click();

  await expect(page.getByTestId("photo-finale")).toBeVisible();
  await expect(page.getByRole("button", { name: "Back to login" })).toBeVisible();
});

test("the public finale cannot navigate to earlier scenes", async ({ page }) => {
  await openLoggedOutHome(page);
  await page.getByRole("button", { name: "See our memories" }).click();
  await expect(page.getByTestId("photo-finale")).toBeVisible();

  await page.keyboard.press("ArrowLeft");
  await expect(page.getByTestId("photo-finale")).toBeVisible();

  const canvas = page.getByTestId("memory-story");
  const box = await canvas.boundingBox();
  if (!box) throw new Error("Memory canvas is not visible.");

  await page.mouse.move(box.x + 100, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 250, box.y + box.height / 2);
  await page.mouse.up();

  await expect(page.getByTestId("photo-finale")).toBeVisible();
  await expect(page.getByTestId("guestbook-scene")).toHaveCount(0);
});

test("normal login starts at the first personalized memory", async ({ page }) => {
  await openLoggedOutHome(page);
  await logIn(page);

  await expect(
    page.getByRole("heading", { level: 2, name: "Hellooo Test Friend!!" }),
  ).toBeVisible();
  await expect(page.locator(".story-progress__count")).toHaveText("01 / 16");
  await expect(page.getByTestId("photo-finale")).toHaveCount(0);
});

test("sending the guestbook message advances to the finale", async ({ page }) => {
  await openLoggedOutHome(page);
  await logIn(page);

  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  for (let memoryNumber = 2; memoryNumber <= 16; memoryNumber += 1) {
    await page.keyboard.press("ArrowRight");
    await expect(page.locator(".story-progress__count")).toHaveText(
      `${String(memoryNumber).padStart(2, "0")} / 16`,
    );
  }

  await expect(page.getByTestId("guestbook-scene")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByTestId("guestbook-scene")).toBeVisible();

  await page.route("**/api/guestbook", async (route) => {
    expect(route.request().method()).toBe("POST");
    expect(route.request().postDataJSON()).toEqual({
      message: "See you again!",
      language: "en",
    });

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    });
  });

  await page.locator("#guestbook-message").fill("See you again!");
  await page.getByRole("button", { name: "Send it →" }).click();

  await expect(page.getByTestId("photo-finale")).toBeVisible({ timeout: 5_000 });
});
