// Pixel-art icons and wordmark, drawn from tiny 1/0 bitmaps.
// Same bitmaps as the GitHub profile README banners.

const ICONS = {
  linkedin: ['1......', '.......', '1.1.11.', '1.11..1', '1.1...1', '1.1...1', '1.1...1'],
  repos: ['1111.....', '1...11111', '1.......1', '111111111', '1.......1', '1.......1', '111111111'],
  web: ['1111111', '1111111', '1.....1', '1.....1', '1.....1', '1.....1', '1111111'],
  mobile: ['11111', '1...1', '1...1', '1...1', '11111', '1.1.1', '11111'],
  data: ['.11111.', '1.....1', '.11111.', '1.....1', '.11111.', '1.....1', '.11111.'],
  game: ['.1111111.', '11.111.11', '1...1.1.1', '11.111.11', '111...111', '.1.....1.'],
  code: ['.....1...', '..1..11..', '.1..1..1.', '1...1...1', '.1..1..1.', '..11..1..', '...1.....'],
  terminal: ['1111111', '1.....1', '1.1...1', '1..1..1', '1.1...1', '1...111', '1111111'],
  mail: ['111111111', '11.....11', '1.1...1.1', '1..1.1..1', '1...1...1', '1.......1', '111111111'],
  pin: ['.111.', '1...1', '1.1.1', '1...1', '.1.1.', '..1..'],
  arrow: ['.1111', '...11', '..1.1', '.1..1', '1....'],
  heart: ['.11.11.', '1111111', '1111111', '.11111.', '..111..', '...1...']
}

const GLYPHS = {
  a: ['.....', '.....', '.111.', '....1', '.1111', '1...1', '.1111'],
  b: ['1....', '1....', '1111.', '1...1', '1...1', '1...1', '1111.'],
  h: ['1....', '1....', '1111.', '1...1', '1...1', '1...1', '1...1'],
  o: ['.....', '.....', '.111.', '1...1', '1...1', '1...1', '.111.'],
  x: ['.....', '.....', '1...1', '.1.1.', '..1..', '.1.1.', '1...1'],
  1: ['..1..', '.11..', '..1..', '..1..', '..1..', '..1..', '.111.']
}

const cells = (rows) =>
  rows.flatMap((row, y) => [...row].map((on, x) => (on === '1' ? [x, y] : null)).filter(Boolean))

export const PixelIcon = ({ name, size = 3, className = '' }) => {
  const rows = ICONS[name]
  const w = rows[0].length
  const h = rows.length
  return (
    <svg
      className={`pixel-icon ${className}`}
      width={w * size}
      height={h * size}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {cells(rows).map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  )
}

// Big pixel wordmark that "types" itself in, with a blinking block cursor.
export const PixelWord = ({ text, className = '' }) => {
  const letters = [...text.toLowerCase()].filter((ch) => GLYPHS[ch])
  const px = []
  letters.forEach((ch, i) =>
    cells(GLYPHS[ch]).forEach(([x, y]) => px.push([i * 6 + x, y]))
  )
  const cursorX = letters.length * 6
  const w = cursorX + 3
  return (
    <svg className={`pixel-word ${className}`} viewBox={`0 0 ${w} 7`} role="img" aria-label={text}>
      {px.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          className="pw-px"
          style={{ animationDelay: `${x * 28 + y * 10}ms` }}
          x={x}
          y={y}
          width="0.875"
          height="0.875"
        />
      ))}
      <rect className="pw-cursor" x={cursorX} y={6} width="2.875" height="0.875" />
    </svg>
  )
}
