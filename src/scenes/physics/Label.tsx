// The bilingual label at the bottom of a physics scene. A dark pill behind the white text keeps it
// readable on bright backgrounds. Every physics scene leaves the band below y = 374 empty for it.

const width = (text: string) =>
  [...text].reduce((w, ch) => w + (/[　-鿿＀-￯]/.test(ch) ? 21 : 11.5), 36)

export default function Label({ text }: { text: string }) {
  const w = Math.min(width(text), 620)
  return (
    <g>
      <rect x={320 - w / 2} y={378} width={w} height={34} rx={17} fill="#2A1A00" opacity={0.72} />
      <text x={320} y={402} textAnchor="middle" className="label">{text}</text>
    </g>
  )
}
