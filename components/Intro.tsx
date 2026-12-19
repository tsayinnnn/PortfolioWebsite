/** Vault-door loading screen. Hidden unless the boot script sets data-intro. */
export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-door intro-door-left" />
      <div className="intro-door intro-door-right" />
      <div className="intro-center">
        <div className="vault">
          <svg className="vault-dial" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="92" stroke="rgb(255 255 255 / 0.3)" strokeWidth="10" strokeDasharray="2 10.04" />
            {[0, 60, 120].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <path d="M100 20V180" stroke="#D6BA7F" strokeWidth="7" strokeLinecap="round" />
                <circle cx="100" cy="20" r="8" fill="#F1E6CC" />
                <circle cx="100" cy="180" r="8" fill="#F1E6CC" />
              </g>
            ))}
          </svg>
          <span className="vault-hub">
            <b>cf</b>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
        </div>
        <p className="intro-name">charlene.bank</p>
        <p className="intro-status">
          <span>Opening your account</span>
          <span>Access granted</span>
        </p>
        <div className="intro-bar" />
      </div>
    </div>
  );
}
