// Marks Hebrew lines with an invisible RIGHT-TO-LEFT MARK so the surface
// reads them right to left, even when a line opens with a Latin word,
// inline code or a number. Code fences are left untouched.

const RLM = '\u200F'
const HEB = /[\u0590-\u05FF\uFB1D-\uFB4F]/g
const LAT = /[A-Za-z]/g

export function isHebrew(s: string): boolean {
  const h = (s.match(HEB) || []).length
  if (h === 0) return false
  const l = (s.match(LAT) || []).length
  return h * 2 >= l // Hebrew is at least a third of the letters
}

// Markdown line prefix: indentation, quote, heading, list marker, checkbox.
const PREFIX = /^(\s*(?:>\s*)*(?:#{1,6}\s+|[-*+]\s+(?:\[[ xX]\]\s+)?|\d+[.)]\s+)?)/

function markLine(line: string): string {
  if (/^\s*\|/.test(line)) {
    // table row: mark each Hebrew cell
    return line.replace(/\|([^|]*)/g, (m, cell: string) =>
      isHebrew(cell) && !cell.trimStart().startsWith(RLM)
        ? '|' + cell.replace(/^(\s*)/, '$1' + RLM)
        : m)
  }
  if (!isHebrew(line)) return line
  const p = (line.match(PREFIX) || [''])[0]
  const rest = line.slice(p.length)
  if (rest.startsWith(RLM)) return line
  return p + RLM + rest
}

export function markRtl(text: string): string {
  if (!HEB.test(text)) return text
  HEB.lastIndex = 0
  let fence: string | null = null
  return text.split('\n').map((line) => {
    const f = line.match(/^\s*(```+|~~~+)/)
    if (f) {
      if (fence === null) fence = f[1][0]
      else if (f[1][0] === fence) fence = null
      return line
    }
    return fence === null ? markLine(line) : line
  }).join('\n')
}
