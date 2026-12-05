import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const year = 2026;
const dateParts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Copenhagen', year: 'numeric', month: 'numeric', day: 'numeric'
}).formatToParts(new Date());
const date = Object.fromEntries(dateParts.map(part => [part.type, Number(part.value)]));

if (date.year !== year || date.month !== 12 || date.day < 5 || date.day > 24) {
  throw new Error('The calendar can only publish a card from 5–24 December 2026 (Copenhagen time).');
}

if (!process.env.PRIZES_JSON) {
  throw new Error('Add the dated prize list as the PRIZES_JSON repository Actions secret.');
}

let prizes;
try {
  prizes = JSON.parse(process.env.PRIZES_JSON);
} catch {
  throw new Error('PRIZES_JSON must contain a valid JSON object keyed by day number.');
}

const prize = prizes[String(date.day)];
if (!prize || typeof prize.title !== 'string' || !prize.title.trim() ||
    typeof prize.description !== 'string' || !prize.description.trim()) {
  throw new Error(`Add a non-empty title and description for December ${date.day} before publishing.`);
}

const template = readFileSync('index.html', 'utf8');
if (!template.includes("'__PUBLISHED_DAY__'") || !template.includes("'__CURRENT_PRIZE_B64__'")) {
  throw new Error('The public page template is missing its publish markers.');
}

const prizeB64 = Buffer.from(JSON.stringify(prize), 'utf8').toString('base64');
const page = template
  .replace("'__PUBLISHED_DAY__'", JSON.stringify(String(date.day)))
  .replace("'__CURRENT_PRIZE_B64__'", JSON.stringify(prizeB64));

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', page);
console.log(`Built the December ${date.day} calendar card for Copenhagen time.`);
