#!/usr/bin/env node
// Remakes public/fonts/bpmf-huninn-little.woff2, the 注音粉圓 font cut down to the characters of the
// 小小 texts (src/zhuyin/texts.ts), and src/zhuyin/font-chars.txt, the list the tests check. Run it when
// src/zhuyin/zhuyin.test.ts says a character is missing from the font.
//
//   pip install fonttools brotli
//   node scripts/zhuyin-font.mjs <path to BpmfHuninn-Regular.ttf>
//
// The full font is in the release of https://github.com/ButTaiwan/bpmfvs (OFL; keep
// public/fonts/LICENSE-BpmfHuninn.txt with the font).
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const font = process.argv[2]
if (!font) { console.error('Usage: node scripts/zhuyin-font.mjs <BpmfHuninn-Regular.ttf>'); process.exit(1) }
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const server = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' })
const { zhuyinTexts } = await server.ssrLoadModule('/src/zhuyin/texts.ts')
await server.close()
const chars = [...new Set(zhuyinTexts().join(''))].sort().join('')
const charsFile = join(root, 'src/zhuyin/font-chars.txt')
writeFileSync(charsFile, chars)
execFileSync('pyftsubset', [font, `--text-file=${charsFile}`,
  // ASCII, CJK and full-width punctuation, dashes and quotes, and the 16 variation selectors that pick a reading.
  '--unicodes=U+0020-007E,U+3000-303F,U+FF01-FF5E,U+E01E0-E01EF,U+2013,U+2014,U+201C,U+201D',
  '--layout-features=*', '--flavor=woff2', `--output-file=${join(root, 'public/fonts/bpmf-huninn-little.woff2')}`], { stdio: 'inherit' })
console.log(`${chars.length} characters -> public/fonts/bpmf-huninn-little.woff2`)
