// Browser tests for Report Due Yesterday.
// Every test starts as a brand-new guest player (empty localStorage, no accounts),
// runs once on a desktop Chrome and once on an iPhone 13 (WebKit, like Safari).
// Run from the tests folder: npm test
const { test, expect } = require("@playwright/test");

// --- helpers ---------------------------------------------------------------

// Opens the game and waits until the SQL engine is ready (the modes and the big button switch on).
async function openGame(page) {
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("#hGo")).toBeEnabled({ timeout: 30_000 });
  return errors;
}

// A mode in the navigation: career, library, classic (Freeplay) or endless.
const modeButton = (page, mode) => page.locator(`#modes [data-mode="${mode}"]`);

// From the home screen to the first request: chapter 1, its lesson, then the editor.
async function openFirstRequest(page) {
  await page.locator("#hGo").click();
  await page.locator("#chGo").click();
  await expect(page.locator("#conceptDlg")).toBeVisible();
  await page.locator("#cdGo").click();
  await expect(page.locator("#taskText")).not.toBeEmpty();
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

// --- tests -----------------------------------------------------------------

test("home: the next request and the board with 11 chapters", async ({ page }) => {
  const errors = await openGame(page);
  await expect(page.getByRole("button", { name: "Report Due Yesterday, back to the board" })).toBeVisible();
  expect((await page.locator("#logoBtn .logo").boundingBox()).width).toBeGreaterThan(100);   // the logo picture, not squeezed by the balance
  await expect(page.locator("#hBalance")).toHaveText("$0");
  await expect(page.locator("#hLine")).not.toBeEmpty();
  await expect(page.locator("#hTrack .sp")).toHaveCount(11);
  await expect(page.locator("#hTrack .sp.now")).toHaveCount(1);
  await expect(page.locator("#hTrack .sp:disabled")).toHaveCount(10);   // later chapters are locked
  await expect(modeButton(page, "library")).toBeEnabled();
  await expect(modeButton(page, "endless")).toBeEnabled();
  expect(errors).toEqual([]);
});

test("Freeplay stays locked until Career is finished", async ({ page }) => {
  await openGame(page);
  await expect(modeButton(page, "classic")).toHaveAttribute("aria-disabled", "true");
  await modeButton(page, "classic").click({ force: true });
  await expect(page.locator(".toast")).toContainText("Freeplay opens");   // a press explains why
  await expect(page.locator("#work")).toBeHidden();
});

test("Career: lesson, correct answer pays, wrong answer does not", async ({ page }) => {
  const errors = await openGame(page);
  await page.locator("#hGo").click();

  // the chapter: the boss's messages are typed in one by one
  await expect(page.locator(".cbubble").first()).toBeVisible();
  await expect(page.locator(".cbubble")).toHaveCount(2, { timeout: 10_000 });

  // first request: a lesson first, then the task
  await page.locator(".citem.now").click();
  await expect(page.locator("#conceptDlg")).toBeVisible();
  await page.locator("#cdGo").click();
  await expect(page.locator("#taskText")).not.toBeEmpty();
  await expect(page.locator("#dataPanel table")).toBeVisible();   // the table it is about is already open

  // a wrong answer: a message, no money, still the same request
  await typeSql(page, "SELECT 1");
  await page.locator("#submit").click();
  await expect(page.locator("#status.err")).not.toBeEmpty();
  expect(await balance(page)).toBe(0);

  // the right answer turns the board green and pays into the account
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  await expect(page.locator("body")).toHaveClass(/win/);
  await expect(page.locator("#status")).toContainText("+$");
  await expect(page.locator("#submit")).toBeHidden();
  const earned = await balance(page);
  expect(earned).toBeGreaterThan(0);
  await expect(page.locator("#playMoney")).toHaveText("$" + (earned * 10).toLocaleString("en-US"));

  // the button leads to the next request; leaving shows the ticked line in the chapter
  await page.locator("#next").click();
  if (await page.locator("#conceptDlg").isVisible()) await page.locator("#cdGo").click();   // the next request starts with a lesson
  await expect(page.locator("body")).not.toHaveClass(/win/);
  await page.locator("#lessonExit").click();
  await expect(page.locator(".citem.done")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("the last request of a chapter shows the bonus and opens the next chapter", async ({ page }) => {
  const errors = await openGame(page);
  await page.evaluate(() => {   // everything in chapter 1 is done except its last request
    const p = PROJECTS[0];
    p.items.forEach(it => { if (it.c) stats.career.seen[it.c] = 1; });
    p.items.slice(0, -1).forEach(it => { stats.career.done[itemKey(p, it)] = 1; });
    renderMenu();
  });
  await page.locator("#hGo").click();   // straight to the request
  await expect(page.locator("#taskText")).not.toBeEmpty();
  await page.evaluate(() => { adminMode = true; });
  await page.locator("#submit").click();
  await page.evaluate(() => { adminMode = false; });
  await page.locator("#next").click();
  await expect(page.locator("#projectDone")).toBeVisible();
  await expect(page.locator("#pdXp")).toContainText("+$");
  await page.locator("#pdNext").click();
  await expect(page.locator("#careerView h1")).toHaveText(await page.evaluate(() => PROJECTS[1].title));
  await page.locator("#logoBtn").click();
  await expect(page.locator("#hTrack .sp.done")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("a request arrives as a message from Ruth", async ({ page }) => {
  await openGame(page);
  await page.locator("#hGo").click();
  await page.locator("#chGo").click();
  await page.locator("#cdGo").click();
  await expect(page.locator("#taskTyping")).toBeVisible();   // three dots first
  await expect(page.locator("#taskText")).not.toBeEmpty();
  await expect(page.locator("#taskTyping")).toBeHidden();
  await expect(page.locator("#taskBar .face")).toBeVisible();
});

test("a chapter slides up over the board and back down, one screen is left each time", async ({ page }) => {
  await openGame(page);
  const sliding = () => page.evaluate(() => [...document.querySelectorAll(".sheet")].map(e => e.id).join());
  await page.locator("#hTrack .sp.now").click();
  expect(["careerView", ""]).toContain(await sliding());
  await expect(page.locator("#careerView")).toBeVisible();
  await expect(page.locator("#intro")).toBeHidden();
  await page.locator("#logoBtn").click();
  await expect(page.locator("#careerView")).toBeHidden();
  await expect(page.locator("#hGo")).toBeInViewport();
  expect(await sliding()).toBe("");
});

test("with reduced motion the request is there at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openGame(page);
  await openFirstRequest(page);
  await expect(page.locator("#taskTyping")).toBeHidden();
  expect(await page.evaluate(() => document.querySelectorAll(".sheet").length)).toBe(0);
});

test("sounds: every moment has its own, the switch turns them off", async ({ page }) => {
  const errors = await openGame(page);
  await page.evaluate(() => { window.heard = []; const real = playSound; window.playSound = (c, out, name, d) => { heard.push(name); real(c, out, name, d); }; });
  const heard = async () => page.evaluate(() => heard.splice(0));
  await page.locator("#settingsBtn").click();   // the first tap allows sound
  await expect.poll(() => page.evaluate(() => audioCtx && audioCtx.state)).toBe("running");
  await page.locator("#accClose").click();
  await page.waitForTimeout(200); await heard();

  await openFirstRequest(page);
  expect(await heard()).toEqual(expect.arrayContaining(["press", "typing", "message"]));
  await typeSql(page, "SELECT 1");
  await page.locator("#submit").click();
  expect(await heard()).toEqual(["press", "wrong"]);
  await page.waitForTimeout(150);   // the same sound twice within 60 ms is played once, and a robot clicks that fast
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  expect(await heard()).toEqual(["press", "right", "money"]);
  await page.locator("#lessonExit").click();
  expect(await heard()).toEqual(["tap"]);   // screens slide silently
  await page.waitForTimeout(150);
  await page.locator("#logoBtn").click();
  expect(await heard()).toEqual(["tap"]);
  await page.evaluate(() => Object.keys(BOARD_SOUNDS.level).forEach(n => playSound(audioCtx, audioOut, n)));   // all 9 can be played
  expect(await heard()).toHaveLength(9);

  await page.locator("#settingsBtn").click();
  await page.locator("#accSound").click();   // off
  await page.waitForTimeout(100); await heard();
  await page.locator("#accClose").click();
  await modeButton(page, "library").click();
  expect(await heard()).toEqual([]);
  expect(errors).toEqual([]);
});

test("typing on a phone: symbols, Run and Submit, no frame around the editor", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "iphone", "touch screens only");
  await openGame(page);
  await openFirstRequest(page);
  await expect(page.locator("#keys")).toBeHidden();
  await page.locator(".CodeMirror").tap();
  await expect(page.locator("body")).toHaveClass(/typing/);
  await expect(page.locator("#hint")).toBeHidden();
  await expect(page.locator("#submit")).toBeInViewport();
  await page.locator('#keys [data-ins="*"]').tap();
  expect(await page.evaluate(() => cm.getValue())).toBe("*");
  await expect(page.locator("body")).toHaveClass(/typing/);   // the keyboard stays
  await page.keyboard.type("d");
  const hints = page.locator(".CodeMirror-hints");
  await expect(hints).toBeVisible();
  expect((await hints.boundingBox()).height).toBeLessThan(130);   // the suggestions stay short, so Run and Submit are not covered
  expect(await page.evaluate(() => [...document.querySelectorAll(".CodeMirror, .CodeMirror *")].filter(e => getComputedStyle(e).outlineStyle !== "none").length)).toBe(0);
});

test("Hint, then the answer", async ({ page }) => {
  await openGame(page);
  await openFirstRequest(page);
  await expect(page.locator("#skip")).toBeHidden();
  await page.locator("#hint").click();
  await expect(page.locator("#helpNote")).toContainText("Hint");
  await page.locator("#skip").click();   // now called Show answer
  await expect(page.locator("#helpNote pre")).toContainText("SELECT");
});

test("progress survives a reload", async ({ page }) => {
  await openGame(page);
  await openFirstRequest(page);
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  await expect(page.locator("#status")).toContainText("+$");
  const earned = await balance(page);

  await page.reload();
  await expect(page.locator("#hGo")).toBeEnabled({ timeout: 30_000 });
  expect(await balance(page)).toBe(earned);
  await expect(page.locator("#hBalance")).toHaveText("$" + (earned * 10).toLocaleString("en-US"));
});

test("Run shows the result, a table button shows the table", async ({ page }) => {
  await openGame(page);
  await openFirstRequest(page);
  await typeSql(page, "SELECT name, price FROM products LIMIT 3");
  await page.locator("#run").click();
  await expect(page.locator("#result table tbody tr")).toHaveCount(3);
  await expect(page.locator("#status")).toHaveText("3 rows");
  await page.locator("#peek button", { hasText: "customers" }).click();
  await expect(page.locator("#dataPanel table")).toBeVisible();
  await expect(page.locator("#result")).toBeHidden();
});

test("Freeplay works once unlocked (admin mode)", async ({ page }) => {
  await openGame(page);
  await page.locator("#settingsBtn").click();
  await page.locator("#adminToggle").click();                 // admin mode opens every lock
  await page.locator("#accClose").click();
  await modeButton(page, "classic").click();
  await expect(page.locator("#taskText")).not.toBeEmpty();
  // switch admin mode off again, so the answer is really checked
  await page.evaluate(() => { adminMode = false; renderAdmin(); });
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  await expect(page.locator("#status")).toContainText("+$");
  expect(await balance(page)).toBeGreaterThan(0);
  await page.locator("#next").click();
  await expect(page.locator("#submit")).toBeVisible();
});

test("Library: search and open an entry with live examples", async ({ page }) => {
  await openGame(page);
  await modeButton(page, "library").click();
  await page.locator("#libSearch").fill("join");
  const first = page.locator("#libItems .lib-item").first();
  await expect(first).toBeVisible();
  await first.click();
  await expect(page.locator(".lib-name")).toBeVisible();
  await expect(page.locator(".lib-name")).toContainText(/JOIN/i);
  await expect(page.locator("#libraryView table").first()).toBeVisible();   // an example ran on the sample database
});

test("Endless: a run with a timer, a right answer leads on, a wrong one ends it", async ({ page }) => {
  await openGame(page);
  await modeButton(page, "endless").click();
  await expect(page.locator("#endlessSetup")).toBeVisible();
  await page.locator("#esGo").click();
  await expect(page.locator("#timer")).toBeVisible();
  await expect(page.locator("#taskText")).not.toBeEmpty();
  await typeSql(page, await solution(page));
  await page.locator("#submit").click();
  await expect(page.locator("#runInfo")).toHaveText("1 correct");
  await expect(page.locator("#taskText")).toBeEmpty();        // Ruth is typing the next request, answers wait for it
  await expect(page.locator("#taskText")).not.toBeEmpty();
  await typeSql(page, "SELECT 1, 2, 3, 4, 5, 6, 7, 8, 9");
  await page.locator("#submit").click();
  await expect(page.locator("#gameover")).toBeVisible();
  await expect(page.locator("#goScore")).toHaveText("1");
});

test("Settings: daily goal and dark mode", async ({ page }) => {
  await openGame(page);
  await page.locator("#settingsBtn").click();
  await expect(page.locator("#account")).toBeVisible();
  await page.locator('#account [data-goal="100"]').click();
  await page.locator("#accTheme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("Escape");
  await page.locator("#moneyBtn").click();
  await expect(page.locator("#hGoalText")).toContainText("$1,000");
});

test("Progress: the balance opens savings goals, skills and awards", async ({ page }) => {
  await openGame(page);
  await page.locator("#moneyBtn").click();
  await expect(page.locator("#trophies")).toBeVisible();
  await expect(page.locator("#tBalance")).toHaveText("$0");
  await expect(page.locator("#hSavings li")).toHaveCount(10);
  await expect(page.locator("#skills .skill")).toHaveCount(9);
  await expect(page.locator("#hAwardCount")).toContainText("0 of");
});

test("the page itself never scrolls and nothing sticks out", async ({ page }) => {
  await openGame(page);
  const overflow = () => page.evaluate(() => {
    const d = document.documentElement, out = [...document.querySelectorAll("header *, .playtop *, .actbar *")].filter(e => e.offsetParent && e.getBoundingClientRect().right > innerWidth + 1);
    return [d.scrollHeight - innerHeight > 1, d.scrollWidth - innerWidth > 1, out.length];
  });
  expect(await overflow()).toEqual([false, false, 0]);
  await openFirstRequest(page);
  await expect(page.locator("#submit")).toBeInViewport();
  expect(await overflow()).toEqual([false, false, 0]);
});
