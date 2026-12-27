// Lists real plans whose price has not been checked in the last 30 days.
import { readdir, readFile } from 'node:fs/promises';

const dir = new URL('../src/content/plans/', import.meta.url);
const files = (await readdir(dir)).filter((f) => f.endsWith('.json'));
const plans = await Promise.all(
  files.map(async (file) => ({ file, ...JSON.parse(await readFile(new URL(file, dir), 'utf8')) })),
);
const real = plans.filter((p) => !p.sample);
const due = real
  .map((p) => ({ ...p, days: Math.floor((Date.now() - Date.parse(p.lastChecked)) / 864e5) }))
  .filter((p) => p.days > 30)
  .sort((a, b) => b.days - a.days);

console.log(`${real.length} real plans, ${plans.length - real.length} samples, ${due.length} due for a check`);
for (const p of due) console.log(`${p.days} days  ${p.file}  ${p.sourceUrl}`);
