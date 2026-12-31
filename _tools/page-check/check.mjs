// Every page of the built site, on two phones, a tablet and a computer, with every tab and every
// chart opened. It fails on anything a visitor would see broken:
//   - the page scrolls sideways, or words are cut off or run past the edge of the screen
//   - words too small to read, or a button too small to tap, on a phone, the words inside a chart too,
//     with each of its filters picked
//   - a title that has left the style every page shares, or a page narrower than the front page
//   - an error on the page, or a file it could not load
// The pages are found in the build, so a new one is checked without being added anywhere.
//
//   node check.mjs <the built site's folder>
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative, sep } from "node:path";
import { chromium } from "playwright";

const SCREENS = [
  { name: "small phone", width: 320, height: 640, phone: true },
  { name: "phone", width: 390, height: 844, phone: true },
  { name: "tablet", width: 768, height: 1024 },
  { name: "computer", width: 1440, height: 900 },
];
const SMALLEST_WORDS = 11; // px, on a phone
const SMALLEST_TAP = 24; // px each way, the least WCAG 2.2 allows (success criterion 2.5.8)
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".ico": "image/x-icon", ".csv": "text/csv", ".txt": "text/plain", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg" };

const site = process.argv[2];
if (!site) {
  console.error("Say which folder holds the built site: node check.mjs <folder>");
  process.exit(2);
}

const files = (await readdir(site, { recursive: true, withFileTypes: true })).filter((f) => f.isFile() && f.name.endsWith(".html"));
const pages = [];
for (const file of files) {
  const path = join(file.parentPath ?? file.path, file.name);
  if ((await readFile(path, "utf8")).includes("rd-main")) pages.push("/" + relative(site, path).split(sep).join("/").replace(/(^|\/)index\.html$/, "$1"));
}

const server = createServer(async (ask, answer) => {
  let path = decodeURIComponent(new URL(ask.url, "http://site").pathname);
  if (path.endsWith("/")) path += "index.html";
  for (const tried of [path, path + ".html"]) {
    try {
      const body = await readFile(join(site, tried));
      answer.writeHead(200, { "content-type": TYPES[extname(tried)] ?? "application/octet-stream" });
      return answer.end(body);
    } catch {}
  }
  answer.writeHead(404).end();
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const home = `http://127.0.0.1:${server.address().port}`;

/** Runs in the page: what a visitor would see broken right now. */
function broken({ phone, smallestWords, smallestTap }) {
  const found = new Set();
  const zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  const said = (words) => `"${words.trim().replace(/\s+/g, " ").slice(0, 50)}"`;
  const parent = (element) => element.parentElement ?? element.getRootNode().host ?? null;
  const seen = (element) => element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  if (document.documentElement.scrollWidth > innerWidth) found.add("the page scrolls sideways");

  const look = (root) => {
    for (const element of root.querySelectorAll("*")) {
      if (element.shadowRoot) look(element.shadowRoot);
      if (element.closest("svg, script, style, template, noscript") || !seen(element)) continue;
      if (phone && element.matches("a, button, summary")) {
        const box = element.getBoundingClientRect();
        const inASentence = element.matches("a") && getComputedStyle(element).display === "inline";
        if (!inASentence && box.width && (box.width < smallestTap || box.height < smallestTap)) {
          found.add(`too small to tap (${Math.round(box.width)} by ${Math.round(box.height)}): ${said(element.getAttribute("aria-label") ?? element.textContent)}`);
        }
      }
      for (const node of element.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
        const words = document.createRange();
        words.selectNodeContents(node);
        const box = words.getBoundingClientRect();
        if (box.width < 2 || box.height < 2) continue;
        if (phone && parseFloat(getComputedStyle(element).fontSize) * zoom < smallestWords) {
          found.add(`too small to read (${getComputedStyle(element).fontSize}): ${said(node.textContent)}`);
        }
        let left = 0;
        let right = innerWidth;
        let scrolls = false; // or is there for screen readers only, in a box a pixel wide
        for (let around = element; around; around = parent(around)) {
          const style = getComputedStyle(around);
          if (style.overflowX === "auto" || style.overflowX === "scroll" || style.textOverflow === "ellipsis") scrolls = true;
          if (style.overflowX === "hidden" || style.overflowX === "clip") {
            const edge = around.getBoundingClientRect();
            if (edge.width <= 2) scrolls = true;
            left = Math.max(left, edge.left);
            right = Math.min(right, edge.right);
          }
        }
        if (!scrolls && (box.left < left - 1.5 || box.right > right + 1.5)) found.add(`cut off: ${said(node.textContent)}`);
      }
    }
  };
  look(document);
  return [...found];
}

/** Runs in the page, on every chart drawn: its words smaller than a phone's reader can read, at the size they are shown. */
function smallInCharts(drawings, smallest) {
  return drawings.flatMap((drawing) => {
    const shown = drawing.getBoundingClientRect().width / drawing.viewBox.baseVal.width;
    const small = [...drawing.querySelectorAll("text")].map((words) => [parseFloat(getComputedStyle(words).fontSize) * shown, words.textContent]).filter(([size, words]) => words.trim() && size < smallest - 0.05);
    if (!small.length) return [];
    const [size, words] = small.sort(([one], [other]) => one - other)[0];
    const chart = drawing.closest(".fp-chart")?.querySelector("h2")?.textContent ?? "a chart";
    return [`${small.length} words too small to read in the chart "${chart}", the smallest ${size.toFixed(1)}px: "${words}"`];
  });
}

/** Runs in the page: picks the filter at one place in every chart's row of them, and says whether any chart has one there. */
function pick(charts, [row, at]) {
  const buttons = charts.map((chart) => chart.querySelectorAll(row)[at]).filter(Boolean);
  for (const button of buttons) button.click();
  return buttons.length > 0;
}

/** Runs in the page: the title's look, and how wide the page's own content is. */
function top() {
  const title = document.querySelector("h1");
  const style = getComputedStyle(title);
  const size = (name) => {
    const probe = document.createElement("span");
    probe.style.cssText = `position:absolute;font-size:var(${name})`;
    document.body.append(probe);
    const px = getComputedStyle(probe).fontSize;
    probe.remove();
    return px;
  };
  const main = document.querySelector(".rd-main");
  const widest = Math.max(...[...main.children].map((part) => part.getBoundingClientRect().width));
  return { titles: document.querySelectorAll("h1").length, size: style.fontSize, align: style.textAlign, face: style.fontFamily, shared: [size("--rd-title"), size("--rd-title-question")], width: Math.round(widest) };
}

const browser = await chromium.launch();
const faults = [];
let views = 0;
await Promise.all(SCREENS.map(async (screen) => {
  const context = await browser.newContext({ viewport: { width: screen.width, height: screen.height }, reducedMotion: "reduce" });
  const widths = new Map();
  for (const path of pages) {
    const page = await context.newPage();
    const note = (where, what) => faults.push(`${path} on a ${screen.name} (${screen.width} wide)${where}: ${what}`);
    page.on("pageerror", (error) => note("", `an error on the page: ${error.message}`));
    page.on("response", (response) => response.url().startsWith(home) && response.status() >= 400 && note("", `could not load ${response.url().slice(home.length)}`));
    await page.goto(home + path, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const charts = page.locator("#findings");
    if (await charts.count()) await charts.locator(".fp-chart").first().waitFor();

    const look = async (where) => {
      views += 1;
      for (const what of await page.evaluate(broken, { phone: Boolean(screen.phone), smallestWords: SMALLEST_WORDS, smallestTap: SMALLEST_TAP })) note(where, what);
    };
    await look("");

    const said = await page.evaluate(top);
    if (said.titles !== 1) note("", `it has ${said.titles} main titles, and needs one`);
    if (said.align !== "center" || !said.face.includes("Space Grotesk") || !said.shared.includes(said.size)) note("", `its title has left the shared style: ${said.size}, ${said.align}, ${said.face.split(",")[0]}`);
    widths.set(path, said.width);

    const tabs = page.locator(".rd-pick button");
    for (let i = 0; i < (await tabs.count()); i += 1) {
      await tabs.nth(i).click();
      await look(`, with ${(await tabs.nth(i).innerText()).trim()} open`);
    }
    if (await charts.count()) {
      await charts.locator(".fp-expand").click();
      await charts.locator(".fp-plot").first().waitFor();
      await look(", with every chart open");
      if (screen.phone) {
        const readable = async (where) => {
          for (const what of await charts.locator(".fp-plot svg").evaluateAll(smallInCharts, SMALLEST_WORDS)) note(where, what);
        };
        await readable(", with every chart open");
        for (const row of [".fp-speeds button", ".fp-ratings button", ".fp-endings button"]) {
          for (let at = 0; await charts.locator(".fp-chart").evaluateAll(pick, [row, at]); at += 1) {
            const where = `, with filter ${at + 1} of ${row.slice(4, -7)} picked`;
            await look(where);
            await readable(where);
          }
        }
      }
    }
    await page.close();
  }
  for (const [path, width] of widths) if (Math.abs(width - widths.get("/")) > 1) faults.push(`${path} on a ${screen.name}: ${width} wide, and the front page is ${widths.get("/")}`);
  await context.close();
}));
await browser.close();
server.close();

if (faults.length) {
  console.error(`${faults.length} thing(s) a visitor would see broken:\n\n${[...new Set(faults)].sort().join("\n")}`);
  process.exit(1);
}
console.log(`Every page is fine on two phones, a tablet and a computer: ${pages.length} pages, ${views} views, with every tab and chart opened, and every chart's filters picked on the phones.`);
