// Terminal-style card: "$ command" bar on top, mono status on the right.
const Card = ({ cmd, status, dot = false, className = '', bodyClassName = '', children }) => (
  <div className={`term-card ${className}`}>
    <div className="term-bar">
      <span className="term-cmd">
        <span className="term-prompt">$</span> {cmd}
      </span>
      {status && (
        <span className="term-status">
          {dot && <span className="pulse-dot" />}
          {status}
        </span>
      )}
    </div>
    <div className={`term-body ${bodyClassName}`}>{children}</div>
  </div>
)

export default Card
