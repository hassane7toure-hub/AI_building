/**
 * Génère un PDF depuis un fichier HTML dans docs/
 * Usage:
 *   npm run guide:pdf
 *   npm run guide:formation:pdf
 *   node scripts/generate-guide-pdf.mjs GGMM-Guide-Formation.html GGMM-Guide-Formation.pdf
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const htmlName = process.argv[2] || "GGMM-Guide-Utilisateur.html";
const pdfName = process.argv[3] || htmlName.replace(/\.html$/i, ".pdf");
const htmlPath = resolve(root, "docs", htmlName);
const pdfPath = resolve(root, "docs", pdfName);

const browserCandidates = [
  process.env.PUPPETEER_EXECUTABLE_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

function findBrowser() {
  for (const p of browserCandidates) {
    if (p && existsSync(p)) return p;
  }
  return undefined;
}

if (!existsSync(htmlPath)) {
  console.error("Fichier introuvable:", htmlPath);
  process.exit(1);
}

let puppeteer;
try {
  puppeteer = await import("puppeteer");
} catch {
  console.error("Puppeteer absent. Exécutez: npm install puppeteer --save-dev");
  process.exit(1);
}

const executablePath = findBrowser();
const launchOptions = { headless: true };
if (executablePath) {
  launchOptions.executablePath = executablePath;
  console.log("Navigateur:", executablePath);
}

const html = readFileSync(htmlPath, "utf8");
const browser = await puppeteer.default.launch(launchOptions);
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
await page.pdf({
  path: pdfPath,
  format: "A4",
  printBackground: true,
  margin: { top: "12mm", right: "14mm", bottom: "14mm", left: "14mm" },
});
await browser.close();
console.log("PDF généré:", pdfPath);
