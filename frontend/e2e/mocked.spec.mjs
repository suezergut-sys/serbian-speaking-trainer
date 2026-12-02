import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { captureMetrics } from "./metrics.mjs";
import { installSyntheticMicrophone, runPracticeFlow } from "./flow.mjs";
const releaseVersion = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version.split('.').slice(0, 2).join('.');

const topic = {
  id: "bank", title_ru: "В банке", description_ru: "Счёт и платежи",
  likely_intents: ["открыть счёт"], suggested_vocabulary: ["račun"], is_custom: false, phrase_count: 20,
};
const session = {
  id: "session-1", status: "active", level: "A2", started_at: "2026-09-29T10:00:00Z",
  requested_length: 10, completed_count: 0,
  topic: { ...topic, source: "preset", target_level: "A2", excluded_domains: [], normalized_prompt_context: "Разговор в банке" },
};
const exercise = (id, source) => ({
  id, session_id: session.id, source_ru: source, targeted_skills: ["modal_verbs"],
  expected_level: "A2", difficulty: 1, word_hints: [{ word_ru: "хочу", translation_sr: "želim" }],
});
const account = {
  id: "user-1", email: "learner@example.invalid", display_name: "Ученик", avatar_url: null,
  role: "user", access_tier: "free", word_cards_announcement_dismissed: true, registered_at: "2026-09-01T10:00:00Z",
  last_active_at: "2026-09-29T10:00:00Z",
  daily_usage: { used: 0, limit: 10, remaining: 10, resets_at: "2026-09-30T00:00:00Z" },
};

async function mockApp(page, submitted) {
  let assistanceEnabled = false;
  await installSyntheticMicrophone(page);
  await page.route("**/api/**", async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    if (!path.startsWith("/api/")) return route.continue();
    const method = request.method();
    let body;
    if (path === "/api/auth/me" && method === "GET") body = account;
    else if (path === "/api/auth/me/android-premium" && method === "POST") body = { ...account, access_tier: "premium" };
    else if (path === "/api/auth/me/preferences") {
      if (method === "PATCH") assistanceEnabled = request.postDataJSON().assistance_enabled;
      body = { assistance_enabled: assistanceEnabled };
    }
    else if (path === "/api/topics" && method === "GET") body = [topic];
    else if (path === "/api/word-cards/summary") body = { total: 0, new: 0, due: 0, limit: 20, remaining: 20, resets_at: "2026-12-02T00:00:00Z", next_due_at: null };
    else if (path === "/api/review-phrases/summary" && method === "GET") body = { phrase_count: 0 };
    else if (path === "/api/sessions/start" && method === "POST") body = { session, exercise: exercise("exercise-1", "Я хочу открыть счёт.") };
    else if (path === "/api/transcriptions" && method === "POST") body = { text: "Želim da otvorim račun." };
    else if (path === "/api/attempts" && method === "POST") {
      submitted.push(request.postDataJSON().transcript_sr);
      body = {
        id: "attempt-1", exercise_id: "exercise-1", transcript_sr: submitted.at(-1), overall_score: 0.96,
        base_score: 0.96, hint_penalty: 0, daily_usage: account.daily_usage,
        analysis: { verdict: "correct", semantic_score: 0.96, grammar_score: 0.96,
          lexical_score: 0.96, naturalness_score: 0.96, pronunciation_score: null,
          fluency_score: 1, corrected_sr: "Želim da otvorim račun.",
          short_feedback_ru: "Верный перевод.", detailed_feedback_ru: "Верный перевод.",
          accepted_alternatives: [], issues: [], demonstrated_skills: [] },
      };
    }
    else if (path === "/api/sessions/session-1/next-exercise" && method === "POST") body = exercise("exercise-2", "Мы можем поговорить завтра.");
    if (body === undefined) throw new Error(`Unexpected mocked API request: ${method} ${path}`);
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) });
  });
  await page.goto("/privacy");
  await page.evaluate(storageKey => {
    localStorage.setItem(storageKey, JSON.stringify({
      access_token: "e2e-local-only", refresh_token: "e2e-local-only", token_type: "bearer",
      expires_in: 60 * 60 * 24 * 365, expires_at: 4102444800,
      user: { id: "user-1", aud: "authenticated", role: "authenticated", email: "learner@example.invalid",
        app_metadata: {}, user_metadata: {}, created_at: "2026-09-01T10:00:00Z" },
    }));
  }, process.env.E2E_AUTH_STORAGE_KEY ?? "sb-e2e-auth-auth-token");
}

const measuredSamples = Number(process.env.E2E_SAMPLES_PER_SCRIPT ?? 1);
for (const layout of ["desktop", "mobile", "android"]) {
  test(`English language: ${layout} settings and canonical phrase`, async ({ page }) => {
    await page.setViewportSize(layout === "desktop" ? { width: 1366, height: 900 } : { width: 393, height: 851 });
    if (layout === "android") await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
    await mockApp(page, []);
    await page.route("**/api/sessions/start", route => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ session, exercise: exercise("exercise-1", "Я хочу открыть новый текущий счёт.") }) }));
    await page.goto("/");
    await page.getByRole("button", { name: "Настройки", exact: true }).click();
    await expect(page.locator(".settings-page:visible fieldset").first()).toHaveClass(/language-settings/);
    await page.getByRole("radio", { name: "English", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Settings", exact: true })).toBeVisible();
    await expect(page.getByRole("radio", { name: "English", exact: true })).toBeChecked();
    expect(await page.evaluate(() => document.documentElement.lang)).toBe("en");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/language-${layout}-settings.png` });
    await page.getByRole("button", { name: "Practice", exact: true }).click();
    await expect(page.getByRole("heading", { name: "I want to open a new current account.", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "want", exact: true })).toBeVisible();
    await page.screenshot({ path: `test-results/language-${layout}-practice.png` });
    await page.reload();
    await expect(page.getByRole("heading", { name: "I want to open a new current account.", exact: true })).toBeVisible();
  });
}
for (const native of [false, true]) {
  test(`${native ? "Android layout" : "web"} dynamic transcription analysis and unavailable fallback`, async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 851 });
    if (native) await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
    await mockApp(page, []);
    await page.route("**/api/auth/me/preferences", route => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ assistance_enabled: true }) }));
    let recordings = 0;
    await page.route("**/api/transcriptions", route => {
      const body = ++recordings === 1 ? {
        text: "🙂 Zelim platitti racun i secer.", raw_text: "🙂 Zelim platitti racun i secer.",
        transcription_id: "receipt-dynamic", assistance_status: "analyzed", changes: [
          [2, 7, "Zelim", "Želim"], [8, 16, "platitti", "platiti"],
          [17, 22, "racun", "račun"], [25, 30, "secer", "šećer"],
        ].map(([start, end, original, replacement]) => ({ start, end, original, replacement,
          kind: "phonetic_ambiguity", action: "suggested", reason_code: "confirm_ambiguous_sound",
          explanation_ru: "Возможно искажение близких звуков или написания при распознавании.",
        })),
      } : { text: "Moj odgovor.", raw_text: "Moj odgovor.", assistance_status: "unavailable" };
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) });
    });
    await page.goto("/");
    await page.getByRole("heading", { name: "Я хочу открыть счёт." }).waitFor();
    await page.getByRole("button", { name: "Ответить голосом" }).click();
    await page.getByRole("button", { name: "Завершить запись" }).click();
    await expect(page.getByRole("button", { name: "Принять подсказку" })).toHaveCount(4);
    const section = page.getByRole("region", { name: "Мягкие подсказки" });
    const style = await section.evaluate(el => ({ background: getComputedStyle(el).backgroundColor, color: getComputedStyle(el).color }));
    expect(style.background).toBe("rgb(7, 22, 42)");
    expect(style.color).toBe("rgb(184, 213, 244)");
    const box = await section.boundingBox();
    expect(box.x + box.width).toBeLessThanOrEqual(394);
    await page.getByRole("button", { name: "Принять подсказку" }).last().click();
    await expect(page.getByLabel("Ваш ответ")).toHaveValue("🙂 Zelim platitti racun i šećer.");
    await page.getByRole("button", { name: "Отменить" }).click();
    await expect(page.getByLabel("Ваш ответ")).toHaveValue("🙂 Zelim platitti racun i secer.");
    await page.getByRole("button", { name: "Записать заново" }).click();
    await page.getByRole("button", { name: "Завершить запись" }).click();
    await expect(page.getByText(/Мягкие подсказки временно недоступны/)).toBeVisible();
    await expect(page.getByLabel("Ваш ответ")).toHaveValue("Moj odgovor.");
    await expect(page.getByRole("button", { name: native ? "Проверить" : "Проверить ответ", exact: true })).toBeEnabled();
  });
}
for (const native of [false, true]) {
  test(`${native ? "Android" : "web"} opt-in assistance and artwork`, async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 851 });
    if (native) await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
    await mockApp(page, []);
    const payloads = [];
    page.on("request", r => { if (new URL(r.url()).pathname === "/api/attempts") payloads.push(r.postDataJSON()); });
    await page.route("**/api/transcriptions", r => r.fulfill({status:200,contentType:"application/json",body:JSON.stringify({text:"Cemu?",raw_text:"Cemu?",transcription_id:"receipt-1",changes:[{start:0,end:4,original:"Cemu",replacement:"Čemu",action:"suggested",kind:"phonetic_ambiguity",reason_code:"confirm_ambiguous_sound"}]})}));
    await page.goto("/");
    await page.getByRole("heading", {name:"Я хочу открыть счёт."}).waitFor();
    await page.getByRole("button", {name:"Настройки",exact:true}).click();
    const toggle = page.getByRole("switch");
    await expect(toggle).not.toBeChecked();
    await toggle.click();
    await expect(toggle).toBeChecked();
    await page.getByRole("button", {name:native ? "Тренировка" : "Практика",exact:true}).click();
    await page.getByRole("button", {name:"Ответить голосом"}).click();
    await page.getByRole("button", {name:"Завершить запись"}).click();
    const answer = page.getByLabel("Ваш ответ");
    await expect(answer).toHaveValue("Cemu?");
    await page.getByRole("button", {name:"Принять подсказку"}).click();
    await expect(answer).toHaveValue("Čemu?");
    await page.getByText("Исходная расшифровка", {exact:true}).click();
    await expect(page.getByText("Cemu?", {exact:true})).toBeVisible();
    const check = page.getByRole("button", {name:native ? "Проверить" : "Проверить ответ",exact:true});
    const retry = page.getByRole("button", {name:"Записать заново"});
    await expect(check).toHaveCSS("border-color", "rgb(87, 201, 255)");
    await expect(retry).toHaveCSS("border-color", "rgb(87, 201, 255)");
    await expect(check).toHaveCSS("color", "rgb(83, 255, 208)");
    await expect(retry).toHaveCSS("animation-name", "none");
    await page.screenshot({path:`../artifacts/soft-assistance-${native ? "android" : "web"}.png`});
    await check.click();
    await expect(page.getByText("Верный перевод.", {exact:true}).first()).toBeVisible();
    expect(payloads[0]).toMatchObject({transcription_id:"receipt-1",accepted_transcription_changes:[0],transcript_sr:"Čemu?"});
  });
}
const warmups = Number(process.env.E2E_WARMUP_PER_SCRIPT ?? 0);
if (!Number.isInteger(measuredSamples) || measuredSamples < 1 || measuredSamples > 30 ||
    !Number.isInteger(warmups) || warmups < 0 || warmups > 5) {
  throw new Error("E2E_SAMPLES_PER_SCRIPT must be 1..30 and E2E_WARMUP_PER_SCRIPT 0..5");
}

for (const { label, typed, normalized } of [
  { label: "latin", typed: "Želim da otvorim račun.", normalized: "Želim da otvorim račun." },
  { label: "cyrillic", typed: "Желим да отворим рачун.", normalized: "Želim da otvorim račun." },
  { label: "mixed", typed: "Žеlim da otvorim račun.", normalized: "Želim da otvorim račun." },
]) {
  for (let sample = -warmups; sample < measuredSamples; sample += 1) {
    test(`mocked complete practice flow: ${label} ${sample < 0 ? `warmup ${-sample}` : `sample ${sample + 1}`}`, async ({ page }) => {
      const submitted = [];
      await mockApp(page, submitted);
      const saveMetrics = captureMetrics(page);
      await page.goto("/?perf=1");
      await runPracticeFlow(page, { topic: /В банке/, transcript: typed, firstPhrase: "Я хочу открыть счёт.", expectedScore: "96%" });
      expect(submitted).toEqual([normalized]);
      if (sample >= 0) await saveMetrics(`mock-${label}-${sample + 1}`);
    });
  }
}


for (const native of [false, true]) {
test(`${native ? "Android layout" : "web"} dark error recovery and transcript actions at phone width`, async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 851 });
  if (native) await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
  const submitted = [];
  await mockApp(page, submitted);
  let transcriptionCount = 0;
  await page.route("**/api/transcriptions", async route => {
    transcriptionCount++;
    await route.fulfill({ status: transcriptionCount === 1 ? 502 : 200, contentType: "application/json", body: JSON.stringify(transcriptionCount === 1 ? {detail: "unavailable"} : {text: "Želim da otvorim račun."}) });
  });
  await page.goto("/");
  await page.getByRole("heading", {name: "Я хочу открыть счёт."}).waitFor();
  await page.getByRole("button", {name: "Ответить голосом"}).click();
  await page.getByRole("button", {name: "Завершить запись"}).click();
  const manual = page.getByRole("button", {name: "Ввести ответ вручную"});
  await expect(manual).toBeVisible();
  const styles = await manual.evaluate(element => {
    const style = getComputedStyle(element);
    return {background: style.backgroundColor, color: style.color, font: style.fontFamily, bodyFont: getComputedStyle(document.body).fontFamily};
  });
  expect(styles.background).toBe("rgb(7, 22, 42)");
  expect(styles.color).toBe("rgb(220, 234, 255)");
  expect(styles.font).toBe(styles.bodyFont);
  await page.getByRole("button", {name: "Ответить голосом"}).click();
  await page.getByRole("button", {name: "Завершить запись"}).click();
  await expect(page.getByLabel("Ваш ответ")).toHaveValue("Želim da otvorim račun.");
  const check = page.getByRole("button", {name: native ? "Проверить" : "Проверить ответ", exact: true});
  const retry = page.getByRole("button", {name: "Записать заново"});
  await expect(check).toBeVisible();
  await expect(retry).toBeVisible();
  const checkBox = await check.boundingBox();
  const retryBox = await retry.boundingBox();
  const textBox = await page.getByLabel("Ваш ответ").boundingBox();
  expect(checkBox.x).toBeLessThan(retryBox.x);
  expect(checkBox.y).toBeGreaterThanOrEqual(textBox.y + textBox.height);
  expect(checkBox.width).toBe(checkBox.height);
  await expect(retry.locator(".mic-retry-ring")).toBeVisible();
  expect(await retry.evaluate(element => getComputedStyle(element).animationName)).toBe("none");
  expect(submitted).toHaveLength(0);
  await check.click();
  await expect(page.getByText("Верный перевод.", {exact: true}).first()).toBeVisible();
  expect(submitted).toHaveLength(1);
});

}


for (const { native, width } of [{ native: false, width: 1280 }, { native: false, width: 393 }, { native: true, width: 393 }]) {
  test(`statistics redesign ${native ? "Android layout" : "web"} ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    if (native) await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
    await mockApp(page, []);
    let phraseRequests = 0;
    await page.route("**/api/statistics/**", async route => {
      const url = new URL(route.request().url());
      let body;
      if (url.pathname.endsWith("/monthly")) {
        const month = url.searchParams.get("month");
        const now = new Date();
        const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
        const key = `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, "0")}-${String(monday.getDate()).padStart(2, "0")}`;
        body = { month, active_days: 1, total_phrases: 12, total_translations: 12, correct_translations: 8, mastered_phrases: 2,
          days: key.startsWith(month) ? [{ date: key, phrase_count: 12, translation_count: 12, correct_translation_count: 8, mastered_phrase_count: 2 }] : [] };
      } else if (url.pathname.endsWith("/phrase-topics")) {
        phraseRequests++;
        body = [{ topic_id: "bank", topic_title: "В банке", phrase_count: 1 }, { topic_id: "cafe", topic_title: "Кафе", phrase_count: 1 }];
      } else if (url.pathname.endsWith("/phrases")) {
        phraseRequests++;
        const id = url.searchParams.get("topic_id");
        expect(["bank", "cafe"]).toContain(id);
        body = { total: 1, page: 1, page_size: "10", total_pages: 1, groups: [{ topic_id: id, topic_title: id === "bank" ? "В банке" : "Кафе", phrases: [{
          id: `phrase-${id}`, source_ru: id === "bank" ? "Фраза банка" : "Фраза кафе", target_sr: "Čaj i kafa.", attempts: 4, status: "mastered", difficulty: "easy", next_review_at: "2026-10-20T00:00:00Z",
        }] }] };
      } else throw new Error(`Unexpected statistics endpoint ${url.pathname}`);
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body) });
    });
    await page.goto("/");
    await page.getByRole("heading", { name: "Я хочу открыть счёт." }).waitFor();
    await page.getByRole("button", { name: "Статистика", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Календарь занятий" })).toBeVisible();
    expect(phraseRequests).toBe(0);
    await expect(page.getByText("от 1 попытки")).toBeVisible();
    await expect(page.getByText("от 10 попыток")).toBeVisible();
    const cells = await page.locator(".calendar-day").evaluateAll(elements => elements.map(element => {
      const box = element.getBoundingClientRect(); return { x: box.x, right: box.right, width: box.width };
    }));
    for (let index = 1; index < cells.length; index++) {
      expect(cells[index].x).toBeGreaterThan(cells[index - 1].right);
      expect(Math.abs(cells[index].width - cells[0].width)).toBeLessThanOrEqual(.02);
    }
    expect(cells.at(-1).right).toBeLessThanOrEqual(width);
    const calendar = page.locator(".calendar-day").first();
    await expect(calendar.locator(".calendar-count")).toHaveText("12");
    const date = await calendar.locator(".calendar-date").boundingBox();
    const count = await calendar.locator(".calendar-count").boundingBox();
    expect(date.y + date.height).toBeLessThan(count.y);
    const dimensions = await page.locator(".daily-chart__column").first().evaluate(column => {
      const names = [".daily-chart__segment--correct", ".daily-chart__segment--other", ".daily-chart__mastered"];
      return names.map(name => { const box = column.querySelector(name).getBoundingClientRect(); return { x: box.x, width: box.width }; });
    });
    for (const box of dimensions) {
      expect(Math.abs(box.width - dimensions[0].width)).toBeLessThanOrEqual(.01);
      expect(Math.abs(box.x - dimensions[0].x)).toBeLessThanOrEqual(.01);
    }
    await page.screenshot({ path: `../artifacts/statistics-redesign-${native ? "android" : "web"}-${width}.png`, fullPage: true });
    await page.getByRole("button", { name: "Фразы по темам →" }).click();
    await expect(page.getByRole("heading", { name: "Фразы по темам" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Календарь занятий" })).toHaveCount(0);
    await expect(page.getByText("Фраза банка", { exact: true })).toBeVisible();
    await page.getByLabel("Тема", { exact: true }).selectOption("cafe");
    await expect(page.getByText("Фраза кафе", { exact: true })).toBeVisible();
    await expect(page.getByText("Фраза банка", { exact: true })).toHaveCount(0);
    await expect(page.getByText("выучена", { exact: true })).toBeVisible();
    await expect(page.getByText("20.10.2026", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const selectStyle = await page.getByLabel("Тема", { exact: true }).evaluate(element => {
      const style = getComputedStyle(element); return { background: style.backgroundColor, color: style.color };
    });
    expect(selectStyle.background).not.toBe("rgb(255, 255, 255)");
    expect(selectStyle.color).toBe("rgb(234, 242, 255)");
    await page.screenshot({ path: `../artifacts/statistics-phrases-${native ? "android" : "web"}-${width}.png`, fullPage: true });
    await page.getByRole("button", { name: "← К статистике" }).click();
    await expect(page.getByRole("heading", { name: "Календарь занятий" })).toBeVisible();
  });
}

for (const native of [false, true]) {
  for (const width of [320, 390]) {
    test(`word hint viewport bounds ${native ? "android" : "web"} ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 740 });
      if (native) await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
      await mockApp(page, []);
      const words = ["Уберите", "пожалуйста", "грязную", "чашку", "стола"];
      await page.route("**/api/sessions/start", route => route.fulfill({ json: { session, exercise: {
        ...exercise("edge-1", "Уберите, пожалуйста, грязную чашку со стола."),
        word_hints: words.map(word_ru => ({ word_ru, translation_sr: word_ru === "грязную" ? "prljavu" : "Veoma dug prevod sa nekoliko reči koji mora da se prenese u više redova" })),
      } } }));
      await page.route("**/word-hints", route => route.fulfill({ json: {
        word_ru: route.request().postDataJSON().word,
        translation_sr: route.request().postDataJSON().word === "грязную" ? "prljavu" : "Veoma dug prevod sa nekoliko reči koji mora da se prenese u više redova", is_learning: true,
      } }));
      await page.goto("/");
      if (native) await page.getByRole("button", { name: /В банке/ }).click();
      await expect(page.getByRole("heading", { name: "Уберите, пожалуйста, грязную чашку со стола." })).toBeVisible();
      await expect(page.locator(".exercise-topic")).not.toContainText("1 / 10");
      for (const word of words) {
        await page.getByRole("button", { name: word, exact: true }).click();
        const popup = page.locator(".word-tooltip");
        await expect(popup).toBeVisible();
        const bounds = await popup.boundingBox();
        expect(bounds.x).toBeGreaterThanOrEqual(11.5);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width - 11.5);
        expect(bounds.y).toBeGreaterThanOrEqual(11.5);
        if (word !== "грязную") expect(bounds.height).toBeGreaterThan(50);
        expect(await popup.evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(14);
      }
      await page.screenshot({ path: `../artifacts/word-hint-${native ? "android" : "web"}-${width}.png` });
      await page.getByRole("button", { name: "Настройки", exact: true }).click();
      await expect(page.locator(".word-tooltip")).toHaveCount(0);
      await expect(page.getByLabel("Версия приложения", { exact: true })).toHaveText(`v.${releaseVersion}`);
    });
  }
}
for (const layout of ["desktop", "android"]) for (const language of ["ru", "en"]) {
  test(`Vocabulary cards: ${layout} ${language}`, async ({ page }) => {
    const native = layout === "android";
    const en = language === "en";
    const limit = native ? 100 : 20;
    await page.setViewportSize(native ? { width: 393, height: 851 } : { width: 1366, height: 900 });
    if (native) await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
    await mockApp(page, []);
    if (en) await page.evaluate(() => localStorage.setItem("serbotalk.interface-language", "en"));

    let saved = false;
    let rated = false;
    const card = {
      id: "word-1", lemma_sr: "želeti", translation_ru: "хотеть", translation_en: "to want",
      example_sr: "Želim da otvorim novi tekući račun.", example_highlight: { start: 0, end: 5 },
      source_text: en ? "I want to open a new current account." : "Я хочу открыть новый текущий счёт.",
      source_language: language, paused: false, revision: 0, due_at: "2026-12-01T10:00:00Z",
    };
    const summary = () => ({ total: Number(saved), new: Number(saved && !rated), due: 0,
      limit, remaining: limit - Number(rated), resets_at: "2099-01-01T00:00:00Z",
      next_due_at: rated ? "2099-01-01T00:00:00Z" : null });
    const json = (route, body) => route.fulfill({ json: body });
    await page.route("**/api/auth/me/android-premium", route => json(route, { ...account, access_tier: "premium" }));
    await page.route("**/api/sessions/start", route => json(route, { session, exercise: exercise("exercise-1", "Я хочу открыть новый текущий счёт.") }));
    await page.route("**/api/exercises/*/word-hints", route => json(route, { word_ru: en ? "want" : "хочу", translation_sr: "želim" }));
    await page.route("**/api/word-cards/summary", route => json(route, summary()));
    await page.route(/\/api\/word-cards\?q=/, route => json(route, { cards: [card], has_more: false }));
    let allowFirstCard;
    const firstCardReady = new Promise(resolve => { allowFirstCard = resolve; });
    await page.route("**/api/word-cards/next", async route => {
      await firstCardReady;
      return json(route, { summary: summary(), card: saved && !rated ? card : null,
        intervals_seconds: { again: 60, hard: 330, good: 600, easy: 86400 } });
    });
    await page.route("**/api/word-cards", route => {
      expect(route.request().postDataJSON()).toEqual({ exercise_id: "exercise-1", word: en ? "want" : "хочу", language });
      saved = true;
      return json(route, { card, created: true });
    });
    await page.route("**/api/word-cards/*/reviews", route => {
      expect(route.request().postDataJSON()).toMatchObject({ rating: "again", revision: 0 });
      rated = true;
      return json(route, { next_due_at: "2099-01-01T00:00:00Z" });
    });

    await page.goto("/");
    if (native) await page.getByRole("button", { name: en ? "Practice" : "Тренировка", exact: true }).click();
    const hint = page.getByRole("button", { name: en ? "want" : "хочу", exact: true });
    await hint.click();
    let prompt = page.getByRole("dialog", { name: en ? "Word hint" : "Подсказка к слову" });
    await expect(prompt.getByText(en ? "Add this word to practice?" : "Добавить слово для запоминания?")).toBeVisible();
    await prompt.getByRole("button", { name: en ? "Not now" : "Не сейчас" }).click();
    expect(saved).toBe(false);
    await hint.click();
    await hint.click();
    prompt = page.getByRole("dialog", { name: en ? "Word hint" : "Подсказка к слову" });
    await expect(prompt.getByText(en ? "Add this word to practice?" : "Добавить слово для запоминания?")).toHaveCount(0);
    await prompt.getByRole("button", { name: en ? "Add to Words" : "Добавить в слова" }).click();
    await expect(prompt.getByText(en ? /Added to Words|Already in Words/ : /Добавлено в слова|Уже в словах/)).toBeVisible();
    await page.keyboard.press("Escape");
    if (native) await page.getByRole("button", { name: en ? "Topics" : "Темы", exact: true }).click();
    const grid = page.locator(native ? ".android-topic-list" : ".desktop-topic-grid");
    const words = grid.getByRole("button", { name: en ? /^Words/ : /^Слова/ });
    const wordsBox = await words.boundingBox();
    const reviewBox = await grid.getByRole("button").first().boundingBox();
    expect(wordsBox.y).toBeCloseTo(reviewBox.y, 0);
    expect(wordsBox.x).toBeGreaterThan(reviewBox.x);
    await words.click();
    const deck = page.getByRole("dialog", { name: en ? "Words" : "Слова", exact: true });
    const workspace = deck.locator(".words-body--study");
    const loading = workspace.getByRole("status");
    await expect(loading).toHaveText(en ? "Loading card" : "Загружаем карточку");
    await expect(loading).toHaveCSS("text-align", "center");
    const loadingBox = await loading.boundingBox();
    const loadingWorkspace = await workspace.boundingBox();
    expect(Math.abs(loadingBox.y + loadingBox.height / 2 - loadingWorkspace.y - loadingWorkspace.height / 2)).toBeLessThan(1);
    allowFirstCard();
    await expect(deck.getByText(`${limit} / ${limit}`)).toBeVisible();
    await expect(deck.getByRole("heading", { name: en ? "to want" : "хотеть", exact: true })).toBeVisible();
    const viewport = page.viewportSize();
    const deckBox = await deck.boundingBox();
    expect(Math.abs(deckBox.height - viewport.height * 2 / 3)).toBeLessThan(1);
    expect(Math.abs(deckBox.x + deckBox.width / 2 - viewport.width / 2)).toBeLessThan(1);
    expect(Math.abs(deckBox.y + deckBox.height / 2 - viewport.height / 2)).toBeLessThan(1);
    const header = deck.locator("header");
    const title = header.getByRole("heading", { name: en ? "Words" : "Слова", exact: true });
    const close = header.getByRole("button", { name: en ? "Close" : "Закрыть" });
    await expect(title).toBeVisible();
    await expect(header.getByRole("button")).toHaveCount(1);
    await expect(close).toHaveText("×");
    const titleBox = await title.boundingBox();
    expect((await close.boundingBox()).x).toBeLessThan(titleBox.x);
    expect(Math.abs(titleBox.x + titleBox.width / 2 - viewport.width / 2)).toBeLessThan(1);
    const progress = deck.locator(".words-progress");
    await expect(progress.getByText(en ? "Due for review" : "К повторению", { exact: false })).toBeVisible();
    await expect(progress.getByText(en ? "Today" : "Сегодня", { exact: false })).toBeVisible();
    const remaining = progress.getByRole("progressbar");
    await expect(remaining).toHaveAttribute("value", String(limit));
    await expect(remaining).toHaveAttribute("max", String(limit));
    const footer = deck.locator("footer");
    const workspaceBox = await workspace.boundingBox();
    const headerBox = await header.boundingBox();
    const footerBox = await footer.boundingBox();
    const progressBox = await progress.boundingBox();
    const topGap = workspaceBox.y - progressBox.y - progressBox.height;
    const bottomGap = footerBox.y - workspaceBox.y - workspaceBox.height;
    expect(topGap).toBeGreaterThan(0);
    expect(Math.abs(topGap - bottomGap)).toBeLessThan(1);
    expect(workspaceBox.width).toBeCloseTo(headerBox.width, 0);
    await expect(workspace).toHaveCSS("background-color", "rgba(5, 18, 37, 0.84)");
    const collection = footer.getByRole("button", { name: en ? "Word collection" : "Картотека слов" });
    await collection.click();
    await expect(deck.getByRole("heading", { name: en ? "Word collection" : "Картотека слов" })).toBeVisible();
    await expect(deck.getByRole("listitem").getByText("želeti", { exact: true })).toBeVisible();
    await footer.getByRole("button", { name: en ? "Back to words" : "Назад к словам" }).click();
    await expect(deck.getByRole("heading", { name: en ? "to want" : "хотеть", exact: true })).toBeVisible();
    await expect(deck.getByText("želeti", { exact: true })).toHaveCount(0);
    await expect(deck.getByText(card.example_sr, { exact: true })).toHaveCount(0);
    await expect(workspace.getByRole("button")).toHaveCount(0);
    await footer.getByRole("button", { name: en ? "Show translation" : "Показать перевод" }).click();
    const answer = deck.getByText("želeti", { exact: true });
    const translation = deck.getByRole("heading", { name: en ? "to want" : "хотеть", exact: true });
    await expect(answer).toBeVisible();
    await expect(answer).toHaveCSS("font-weight", "700");
    await expect(answer).toHaveCSS("color", "rgb(69, 214, 255)");
    await expect(translation).toHaveCSS("font-weight", "400");
    const fontSize = locator => locator.evaluate(element => parseFloat(getComputedStyle(element).fontSize));
    expect(await fontSize(answer)).toBeGreaterThan(await fontSize(translation));
    expect((await answer.boundingBox()).y).toBeLessThan((await translation.boundingBox()).y);
    const ratings = footer.locator(".words-ratings");
    const ratingStyle = { again: "rgb(255, 158, 170)", hard: "rgb(242, 189, 90)", good: "rgb(104, 188, 255)", easy: "rgb(100, 223, 184)" };
    for (const [rating, color] of Object.entries(ratingStyle)) {
      await expect(ratings.locator(`[data-rating=${rating}]`)).toHaveCSS("color", color);
    }
    const [againBox, hardBox, goodBox, easyBox] = await Promise.all((await ratings.getByRole("button").all()).map(button => button.boundingBox()));
    expect(againBox.y).toBeCloseTo(hardBox.y, 0);
    expect(goodBox.y).toBeCloseTo(easyBox.y, 0);
    expect(againBox.x).toBeCloseTo(goodBox.x, 0);
    expect(hardBox.x).toBeGreaterThan(againBox.x);
    expect(goodBox.y).toBeGreaterThan(againBox.y);
    const exampleFocus = deck.locator(".words-example-focus");
    await expect(exampleFocus).toHaveText("Želim");
    await expect(exampleFocus).toHaveCSS("color", "rgb(69, 214, 255)");
    const example = exampleFocus.locator("..");
    await expect(example).toHaveText(card.example_sr);
    await expect(example).toHaveCSS("text-align", "center");
    await expect(workspace.getByText(card.source_text, { exact: true })).toHaveCSS("text-align", "center");
    await deck.getByRole("button", { name: en ? /^Forgot/ : /^Не вспомнил/ }).click();
    await expect(deck.getByText(`${limit - 1} / ${limit}`)).toBeVisible();
    await expect(remaining).toHaveAttribute("value", String(limit - 1));
    const emptyState = workspace.getByRole("status");
    await expect(emptyState).toContainText(en ? "No cards are due right now." : "Сейчас нет карточек к повторению.");
    await expect(emptyState.getByText(en ? /Next review/ : /Следующее повторение/)).toHaveCSS("text-align", "center");
    await expect(emptyState.getByText(en ? "No cards are due right now." : "Сейчас нет карточек к повторению.")).toHaveCSS("text-align", "center");
    expect(await deck.evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    await header.getByRole("button", { name: en ? "Close" : "Закрыть" }).click();
    await expect(words).toBeDisabled();
    await expect(words).toContainText("0");
  });
}

for (const layout of ["web", "android"]) for (const language of ["ru", "en"]) {
  test(`Words announcement: ${layout} ${language}`, async ({ page }) => {
    const native = layout === "android";
    const en = language === "en";
    await page.setViewportSize(native ? { width: 360, height: 740 } : { width: 1366, height: 900 });
    if (native) await page.addInitScript(() => { window.CapacitorCustomPlatform = { name: "android" }; });
    await mockApp(page, []);
    if (en) await page.evaluate(() => localStorage.setItem("serbotalk.interface-language", "en"));
    let dismissals = 0;
    const endpoint = native ? "**/api/auth/me/android-premium" : "**/api/auth/me";
    await page.route(endpoint, route => route.fulfill({ json: {
      ...account, access_tier: native ? "premium" : "free", word_cards_announcement_dismissed: false,
    } }));
    await page.route("**/api/auth/me/announcements/word-cards/dismissal", route => {
      dismissals++;
      return route.fulfill({ status: 204 });
    });
    await page.goto("/");
    const panel = page.getByRole("complementary", { name: en ? "New: Word cards" : "Новое: карточки слов" });
    await expect(panel).toBeVisible();
    const bounds = await panel.boundingBox();
    const viewport = page.viewportSize();
    expect(Math.abs(bounds.x + bounds.width / 2 - viewport.width / 2)).toBeLessThan(1);
    expect(Math.abs(bounds.y + bounds.height / 2 - viewport.height / 2)).toBeLessThan(1);
    expect(bounds.x >= 0 && bounds.y >= 0 && bounds.y + bounds.height <= viewport.height).toBe(true);
    await panel.getByRole("button", { name: en ? "Close" : "Закрыть" }).click();
    await expect(panel).toHaveCount(0);
    await expect.poll(() => dismissals).toBe(1);
    await page.reload();
    await expect(page.getByRole("button", { name: en ? "Settings" : "Настройки", exact: true })).toBeVisible();
    await expect(panel).toHaveCount(0);
  });
}
