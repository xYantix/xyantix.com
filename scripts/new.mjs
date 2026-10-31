// Create a new post:  npm run new writeup "My cool bug"   |   npm run new note "Optional title"
import { writeFileSync, existsSync } from 'node:fs';

const [kind, ...words] = process.argv.slice(2);
const title = words.join(' ').trim();
if (!['writeup', 'note'].includes(kind) || (kind === 'writeup' && !title)) {
  console.error('usage: npm run new writeup "Title"  |  npm run new note ["Title"]');
  process.exit(1);
}

const date = new Date().toISOString().slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const yaml = (s) => `'${s.replace(/'/g, "''")}'`;

const [file, body] =
  kind === 'writeup'
    ? [
        `src/content/writeups/${slug}.md`,
        `---
title: ${yaml(title)}
description: ''
date: ${date}
tags: []
# severity: critical | high | medium | low | info
# cve: CVE-2026-XXXXX
# program: ''
# bounty: ''
# status: disclosed | patched | research | wontfix
draft: true
---

## TL;DR

## Details

## Impact

## Timeline
`,
      ]
    : [
        `src/content/notes/${date}-${slug || Date.now().toString(36)}.md`,
        `---
${title ? `title: ${yaml(title)}\n` : ''}date: ${date}
tags: []
---

`,
      ];

if (existsSync(file)) {
  console.error(`already exists: ${file}`);
  process.exit(1);
}
writeFileSync(file, body);
console.log(`created ${file}`);
