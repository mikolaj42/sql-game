// Browser tests for Report Due Yesterday.
// Every test starts as a brand-new guest player (empty localStorage, no accounts),
// runs once on a desktop Chrome and once on an iPhone 13 (WebKit, like Safari).
// Run from the tests folder: npm test
const { test, expect } = require("@playwright/test");

// --- helpers ---------------------------------------------------------------

// Opens the game and waits until the SQL engine is ready (the mode cards switch on).
async function openGame(page) {
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator('#intro [data-mode="career"]')).toBeEnabled({ timeout: 30_000 });
  return errors;
}

// Writes into the CodeMirror editor (typing into it is slow and fragile, so set the value directly).
async function typeSql(page, sql) {
  await page.evaluate(q => cm.setValue(q), sql);
}

// The correct query for the task on screen (the game's own solution).
async function solution(page) {
  return page.evaluate(() => solutionOf(current));
}

// Money on the account, read from the game state (1 point = $10 on screen).
async function balance(page) {
  return page.evaluate(() => points);
}

const isPhone = testInfo => testInfo.project.name === "iphone";

// On phones the workspace shows one pane at a time; the Query tab holds the editor and buttons.
async function showQueryTab(page, testInfo) {
  if (isPhone(testInfo)) await page.locator('#mtabs [data-tab="query"]').click();
}

// --- tests -----------------------------------------------------------------

test("menu loads without errors", async ({ page }) => {
  const errors = await openGame(page);
  await expect(page.locator(".hm-logo:visible")).toContainText("Report Due");
  await expect(page.locator("#hBalance")).toHaveText("$0");
  await expect(page.locator('#intro [data-mode="library"]')).toBeEnabled();
  await expect(page.locator('#intro [data-mode="endless"]')).toBeEnabled();
  await expect(page.locator("#hSkills .hm-skill")).toHaveCount(9);
  await expect(page.locator("#hAwardCount")).toContainText("0 /");
  expect(errors).toEqual([]);
});

test("Freeplay stays locked until Career is finished", async ({ page }) => {
  await openGame(page);
  const card = page.locator('#intro [data-mode="classic"]');
  await expect(card).toBeDisabled();
  await expect(page.locator("#mFreeplay")).toHaveText("After Career");
});

test("Career: lesson, correct answer pays, wrong answer does not", async ({ page }, testInfo) => {
  const errors = await openGame(page);
  await page.locator('#intro [data-mode="career"]').click();

  // board: 11 projects and the Career account with its savings goals
  await expect(page.locator(".cproj")).toHaveCount(11);
  await expect(page.locator(".cbank-bal b")).toHaveText("$0");
  await expect(page.locator(".cprojects-h")).toHaveText("Projects");

  // open the first project: the boss's messages are typed in one by one
  await page.locator(".cproj").first().click();
  await expect(page.locator("#careerReport .cbubble").first()).toBeVisible();
  await expect(page.locator("#careerReport .cbubble")).toHaveCount(2, { timeout: 10_000 });

  // first line: a lesson first, then the task
  await page.locator(".citem.current").first().click();
  await expect(page.locator("#conceptDlg")).toBeVisible();
  await page.locator("#cdGo").click();
  await expect(page.locator("#taskText")).not.toBeEmpty();

  // a wrong answer: error message, no money
  await showQueryTab(page, testInfo);
  await typeSql(page, "SELECT 1");
  await page.locator("#submit").click();
  await expect(page.locator("#status")).not.toBeEmpty();
  expect(await balance(page)).toBe(0);

  // the right answer pays into the account
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  await expect(page.locator("#status")).toContainText("+$");
  expect(await balance(page)).toBeGreaterThan(0);

  // back on the project page the line is ticked
  await expect(page.locator("#careerReport .citem.done").first()).toBeVisible({ timeout: 10_000 });
  expect(errors).toEqual([]);
});

test("progress survives a reload", async ({ page }, testInfo) => {
  await openGame(page);
  await page.locator('#intro [data-mode="career"]').click();
  await page.locator(".cproj").first().click();
  await page.locator(".citem.current").first().click();
  await page.locator("#cdGo").click();
  await showQueryTab(page, testInfo);
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  await expect(page.locator("#status")).toContainText("+$");
  const earned = await balance(page);

  await page.reload();
  await expect(page.locator('#intro [data-mode="career"]')).toBeEnabled({ timeout: 30_000 });
  expect(await balance(page)).toBe(earned);
  await expect(page.locator("#hBalance")).toHaveText("$" + (earned * 10).toLocaleString("en-US"));
});

test("Run shows the result table", async ({ page }, testInfo) => {
  await openGame(page);
  await page.locator('#intro [data-mode="career"]').click();
  await page.locator(".cproj").first().click();
  await page.locator(".citem.current").first().click();
  await page.locator("#cdGo").click();
  await showQueryTab(page, testInfo);
  await typeSql(page, "SELECT name, price FROM products LIMIT 3");
  await page.locator("#run").click();
  // on phones Run switches to the Result tab by itself
  if (isPhone(testInfo)) await expect(page.locator("#work")).toHaveAttribute("data-tab", "result");
  await expect(page.locator("#result table tbody tr")).toHaveCount(3);
});

test("Freeplay works once unlocked (admin mode)", async ({ page }, testInfo) => {
  await openGame(page);
  await page.locator("#adminToggle").click();                 // admin mode opens every lock
  const card = page.locator('#intro [data-mode="classic"]');
  await expect(card).toBeEnabled();
  await card.click();
  await expect(page.locator("#taskText")).not.toBeEmpty();
  // switch admin mode off again, so the answer is really checked
  await page.evaluate(() => { adminMode = false; renderAdmin(); });
  await showQueryTab(page, testInfo);
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  await expect(page.locator("#status")).toContainText("+$");
  expect(await balance(page)).toBeGreaterThan(0);
});

test("Library: search and open an entry with live examples", async ({ page }) => {
  await openGame(page);
  await page.locator('#intro [data-mode="library"]').click();
  await page.locator("#libSearch").fill("join");
  const first = page.locator("#libItems .lib-item").first();
  await expect(first).toBeVisible();
  await first.click();
  await expect(page.locator(".lib-name")).toBeVisible();
  await expect(page.locator(".lib-name")).toContainText(/JOIN/i);
  await expect(page.locator("#libraryView table").first()).toBeVisible();   // an example ran on the sample database
});

test("Endless: a run starts with a timer", async ({ page }) => {
  await openGame(page);
  await page.locator('#intro [data-mode="endless"]').click();
  await expect(page.locator("#endlessSetup")).toBeVisible();
  await page.locator("#esGo").click();
  await expect(page.locator("#timer")).toBeVisible();
  await expect(page.locator("#taskText")).not.toBeEmpty();
});

test("Settings: daily goal and dark mode", async ({ page }) => {
  await openGame(page);
  await page.locator("#homeSettings").click();
  await expect(page.locator("#account")).toBeVisible();
  await page.locator('#account [data-goal="100"]').click();
  await page.locator("#accTheme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("Escape");
  await expect(page.locator("#hGoalText")).toContainText("$1,000");
});

test("Awards: See all opens the progress dialog", async ({ page }) => {
  await openGame(page);
  await page.locator("#homeAwards").click();
  await expect(page.locator("#trophies")).toBeVisible();
  await expect(page.locator("#tsum")).toContainText("Balance: $0");
});

test("phone layout: the page itself never scrolls", async ({ page }, testInfo) => {
  test.skip(!isPhone(testInfo), "phone only");
  await openGame(page);
  await page.locator('#intro [data-mode="career"]').click();
  await page.locator(".cproj").first().click();
  await page.locator(".citem.current").first().click();
  await page.locator("#cdGo").click();
  await expect(page.locator("#mtabs")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  expect(overflow).toBeLessThanOrEqual(1);
});
