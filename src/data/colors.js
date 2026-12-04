// Dot colors for tech pills (GitHub language colors where they exist).
// 'fg' means "use the text color" — for brands that are black/white.
export const TECH_COLORS = {
  HTML: '#e34c26', CSS: '#663399', JavaScript: '#f1e05a', TypeScript: '#3178c6',
  React: '#61dafb', Svelte: '#ff3e00', 'Vue.js': '#41b883', ViteJS: '#646cff',
  Flutter: '#42a5f5', Dart: '#00b4ab', Flask: 'fg', PHP: '#4f5d95',
  Java: '#b07219', 'C++': '#f34b7d', C: '#8a8a8a', Python: '#3572a5',
  MySQL: '#4479a1', MariaDB: '#c0765a', Firebase: '#ffca28', Supabase: '#3ecf8e',
  Git: '#f05032', GitHub: 'fg', Docker: '#2496ed', 'VS Code': '#007acc',
  Figma: '#f24e1e', Intellij: '#fe2857', Eclipse: '#f7941e',
  'Three.js': 'fg', 'Cloudflare Workers': '#f38020', Hono: '#ff5b11',
  'Jikan API': '#2e51a2', Provider: '#02569b'
}

export const techColor = (name) => {
  const c = TECH_COLORS[name]
  return !c || c === 'fg' ? 'var(--fg)' : c
}
