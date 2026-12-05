#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PKG_ROOT = path.resolve(__dirname, '..');

const EDITIONS = ['focus', 'creative', 'night-ops', 'wellness', 'editorial'];
const MOTIONS = ['elastic', 'calm', 'playful', 'off'];

function parseArgs(argv) {
  const opts = { command: 'init', edition: null, motion: null, dir: 'src/soft-geo', help: false };
  for (const arg of argv) {
    if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg === 'init') opts.command = 'init';
    else if (arg.startsWith('--edition=')) opts.edition = arg.split('=')[1];
    else if (arg.startsWith('--motion=')) opts.motion = arg.split('=')[1];
    else if (arg.startsWith('--dir=')) opts.dir = arg.split('=')[1];
  }
  return opts;
}

function buildExampleHtml(edition, motion) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>soft-geo · ${edition}</title>
    <link rel="stylesheet" href="./soft-geo-dropin.css" />
  </head>
  <body class="sg-canvas" data-sg-edition="${edition}" data-sg-motion="${motion}" style="padding:40px;max-width:860px;margin:0 auto;">
    <div class="sg-bento-navy sg-float" style="margin-bottom:20px;">
      <span class="sg-badge sg-badge-mint">${edition} · ${motion}</span>
      <h1 style="margin:14px 0 6px;font-size:28px;">soft-geo Ready</h1>
      <p style="opacity:0.8;font-size:14px;margin:0 0 18px;">Edit tokens.css / edition.css or drop classes into your HTML.</p>
      <button class="sg-pill sg-pill-primary">Primary Action</button>
      <button class="sg-pill sg-pill-mint">Mint Pill</button>
    </div>
    <div class="sg-bento">
      <h2 style="margin:0 0 12px;font-size:16px;">Quick Input</h2>
      <input class="sg-input" placeholder="Type anything..." />
    </div>
  </body>
</html>
`;
}

export async function runCli(argv = process.argv.slice(2), cwd = process.cwd()) {
  const opts = parseArgs(argv);
  if (opts.help) {
    console.log(
      [
        'soft-geo CLI',
        '',
        'Usage:',
        '  npx --yes github:O-O1112/soft-geo init [options]',
        '',
        'Options:',
        `  --edition=<name>   ${EDITIONS.join(' | ')} (default: focus)`,
        `  --motion=<preset>  ${MOTIONS.join(' | ')} (default: elastic)`,
        '  --dir=<path>       Target directory (default: src/soft-geo)',
        '  -h, --help         Show help',
      ].join('\n'),
    );
    return { skipped: true };
  }

  let edition = opts.edition;
  let motion = opts.motion;

  if ((!edition || !motion) && process.stdin.isTTY && !process.env.CI && !process.env.VITEST) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    try {
      if (!edition) {
        console.log('\nChoose a soft-geo Edition Pack:');
        EDITIONS.forEach((ed, idx) => console.log(`  ${idx + 1}. ${ed}`));
        const ans = (await rl.question('Edition [1-5, default 1 focus]: ')).trim();
        const num = Number(ans);
        edition = num >= 1 && num <= EDITIONS.length ? EDITIONS[num - 1] : EDITIONS.includes(ans) ? ans : 'focus';
      }
      if (!motion) {
        console.log('\nChoose a Kinetic Motion Preset:');
        MOTIONS.forEach((m, idx) => console.log(`  ${idx + 1}. ${m}`));
        const ans = (await rl.question('Motion [1-4, default 1 elastic]: ')).trim();
        const num = Number(ans);
        motion = num >= 1 && num <= MOTIONS.length ? MOTIONS[num - 1] : MOTIONS.includes(ans) ? ans : 'elastic';
      }
    } finally {
      rl.close();
    }
  }

  edition = EDITIONS.includes(edition ?? '') ? edition : 'focus';
  motion = MOTIONS.includes(motion ?? '') ? motion : 'elastic';

  const targetDir = path.resolve(cwd, opts.dir);
  fs.mkdirSync(targetDir, { recursive: true });

  const copies = [
    ['src/tokens/tokens.css', 'tokens.css'],
    ['src/tokens/motion.css', 'motion.css'],
    [`src/packs/${edition}.css`, 'edition.css'],
    ['src/tokens/dropin.css', 'soft-geo-dropin.css'],
  ];

  const written = [];
  for (const [srcRel, destName] of copies) {
    const dest = path.join(targetDir, destName);
    fs.copyFileSync(path.join(PKG_ROOT, srcRel), dest);
    written.push(destName);
  }

  const htmlPath = path.join(targetDir, 'soft-geo.example.html');
  fs.writeFileSync(htmlPath, buildExampleHtml(edition, motion), 'utf8');
  written.push('soft-geo.example.html');

  console.log(`\nsoft-geo initialized in ${targetDir}`);
  console.log(`  Edition: ${edition} | Motion: ${motion}`);
  console.log(`  Files:   ${written.join(', ')}`);
  return { edition, motion, targetDir, written };
}

let isCliEntry = false;
try {
  isCliEntry = Boolean(process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(__filename));
} catch {
  isCliEntry = false;
}

if (isCliEntry) {
  runCli().catch((err) => {
    console.error('soft-geo CLI failed:', err);
    process.exit(1);
  });
}
