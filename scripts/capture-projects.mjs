import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const browser = await chromium.launch({ channel: "msedge" });
const root = "https://vince121704.github.io/developer-portfolio/";
const projects = [
  {
    id: "give-take-react",
    url: "https://vince121704.github.io/give-and-take-react/",
  },
  ...[1, 2, 3, 4, 5].map((n) => ({
    id: `activity-${n}`,
    url: `${root}activities/activity-${n}/index.html`,
  })),
];
await mkdir("public/screenshots", { recursive: true });
try {
  for (const { id, url } of projects) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor: 1,
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const response = await page.goto(url, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    if (!response?.ok()) throw new Error(`Failed to capture ${url}`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => img.decode().catch(() => {})),
      );
    });
    await page.screenshot({
      path: `public/screenshots/${id}.png`,
      animations: "disabled",
    });
    console.log(`${id}: ${await page.title()}`);
    await context.close();
  }
  await writeFile(
    "public/screenshots/sources.json",
    JSON.stringify(
      {
        capturedAt: new Date().toISOString(),
        viewport: { width: 1440, height: 1000 },
        projects,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
