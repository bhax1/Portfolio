// GitHub-style contribution grid. Random levels from a fixed seed, a few
// "live" cells cycling through the greens, or a lit `pattern` (e.g. HI!).

const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

const ContribGrid = ({ cols = 18, rows = 7, seed = 1337, pattern = null, className = '', label }) => {
  const rand = rng(seed)
  const lit = new Set()
  if (pattern) {
    for (const [c0, glyph] of Object.entries(pattern))
      glyph.forEach((row, r) =>
        [...row].forEach((ch, c) => ch === '1' && lit.add(`${+c0 + c},${r + 1}`))
      )
  }

  const cellsOut = []
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const key = `${c},${r}`
      let lvl
      let cls = ''
      let delay
      if (pattern) {
        if (lit.has(key)) {
          cls = 'cg-hi'
          lvl = 4
          delay = `${(c * 0.09).toFixed(2)}s`
        } else lvl = rand() < 0.22 ? 1 : 0
      } else {
        const v = rand()
        lvl = v < 0.42 ? 0 : v < 0.66 ? 1 : v < 0.82 ? 2 : v < 0.93 ? 3 : 4
        if (rand() < 0.16) {
          cls = 'cg-live'
          delay = `${Math.round(rand() * 4000)}ms`
        }
      }
      cellsOut.push(
        <rect
          key={key}
          className={`cg-l${lvl} ${cls}`}
          style={delay ? { animationDelay: delay } : undefined}
          x={c * 16}
          y={r * 16}
          width="12"
          height="12"
          rx="2"
        />
      )
    }
  }

  return (
    <svg
      className={`contrib-grid ${className}`}
      viewBox={`0 0 ${cols * 16 - 4} ${rows * 16 - 4}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      {cellsOut}
    </svg>
  )
}

export const Legend = () => (
  <div className="cg-legend" aria-hidden="true">
    <span>Less</span>
    {[0, 1, 2, 3, 4].map((l) => (
      <i key={l} className={`cg-swatch cg-bg${l}`} />
    ))}
    <span>More</span>
  </div>
)

export default ContribGrid
