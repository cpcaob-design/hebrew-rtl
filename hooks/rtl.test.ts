import { expect, test } from 'claude-code/testing'
import { markRtl } from './rtl'

const R = '\u200F'

test('Hebrew lines get a right-to-left mark after the markdown prefix', async () => {
  const src = [
    '`file.md` הוא הקובץ',
    '- 3 משימות פתוחות',
    '## Next שלב',
    'plain English line',
    '```',
    'const x = "שלום"',
    '```',
    '| שם | value |',
  ].join('\n')
  const out = markRtl(src).split('\n')
  expect(out[0]).toBe(R + '`file.md` הוא הקובץ')
  expect(out[1]).toBe('- ' + R + '3 משימות פתוחות')
  expect(out[2]).toBe('## ' + R + 'Next שלב')
  expect(out[3]).toBe('plain English line')
  expect(out[5]).toBe('const x = "שלום"')
  expect(out[7]).toBe('| ' + R + 'שם | value |')
  expect(markRtl(markRtl(src))).toBe(markRtl(src))
})
