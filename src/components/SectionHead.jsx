// "~/skills" path label + title, used above each section's card(s).
const SectionHead = ({ path, title, note }) => (
  <header className="section-head">
    <p className="section-path">
      <span>~/</span>
      {path}
    </p>
    <h2>{title}</h2>
    {note && <p className="section-note">{note}</p>}
  </header>
)

export default SectionHead
