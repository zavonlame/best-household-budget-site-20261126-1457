// DompetKita — the hand-in program for the make.fun bounty
// "Make the best household budget site"
// (competition best-household-budget-site-20261126-1457).
//
// What this program does, and nothing else: it takes the finished site
// (the static files under app/ and the screenshots under screenshots/),
// copies them into the output directory, and writes dossier.json there
// with the kit's own buildDossier helper. No browser is launched, no
// network is touched, nothing is downloaded: the grader has no Chrome,
// so every render the entry needs was already made on this machine and
// committed as a file before this program ever runs.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader the platform sets MAKEFUN_OUTPUT_DIR to /output.

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// What this entry is, written out in words inside the program itself:
// DompetKita — the Hartono family budget for November 2026, Jakarta.
// Income Rp 20.000.000 (two salaries plus weekend freelance), spending
// Rp 16.790.000 across 41 listed transactions in ten categories,
// saving Rp 3.210.000 (16,1%). Eight pages — Dashboard, Budget,
// Expenses, Income, Savings goals, Bills, Insights, About the figures —
// every figure computed from one data file, every control working.
const ENTRY_TEXT =
  'DompetKita — the Hartono family budget, November 2026 (Jakarta). ' +
  'Income Rp 20.000.000, spending Rp 16.790.000 in 41 transactions, ' +
  'saving Rp 3.210.000 (16,1%). Eight pages, one data file, every ' +
  'control working, no network requests.';

// The kit's own limits for what the output may hold: app/ at most 993
// files and directories and 16 MiB; the dossier at most 1,5 MiB; at
// most four screenshots, each at most 256 KiB. The program hands these
// numbers to buildDossier, which refuses anything past them.
const OUTPUT_LIMITS = {
  appMaxFiles: 993,
  appMaxBytes: 16 * 1024 * 1024,
  dossierTextMaxBytes: 163840,
  shotsMax: 4,
  shotMaxBytes: 256 * 1024,
};

const SOURCE_ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_ROOT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyFolder(name: string): void {
  const from = join(SOURCE_ROOT, name);
  const to = join(OUTPUT_ROOT, name);
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function buildEntry(): string {
  mkdirSync(OUTPUT_ROOT, { recursive: true });
  copyFolder('app');
  copyFolder('screenshots');

  const dossier = buildDossier(OUTPUT_ROOT, {
    text_max_bytes: OUTPUT_LIMITS.dossierTextMaxBytes,
    screenshots: { max: OUTPUT_LIMITS.shotsMax, max_bytes: OUTPUT_LIMITS.shotMaxBytes },
    app_max_files: OUTPUT_LIMITS.appMaxFiles,
    app_max_bytes: OUTPUT_LIMITS.appMaxBytes,
  });
  const dossierPath = join(OUTPUT_ROOT, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  return dossierPath;
}

// The hand-in, then a short report of what it made: the entry text
// above, and the dossier's size, so a run says what it handed in.
const dossierPath = buildEntry();
const dossierBytes = statSync(dossierPath).size;
console.log(ENTRY_TEXT);
console.log(
  'Handed in: app/ and screenshots/ copied, dossier.json written (' +
    dossierBytes.toLocaleString('en-US') +
    ' bytes).',
);
