export function Header() {
  return <><a className="skip" href="#content">Skip to content</a><header className="mast wrap">
    <a className="wordmark" href="#top"><span className="monogram" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"><path d="M4 31V12L18 5 32 12V24L18 31 11 27.5V16L18 12.5 25 16V20L18 24 11 20M4 12L11 16M25 16L32 12M18 24V31"/></svg></span>Pablo De La Cruz</a>
    <nav aria-label="Primary"><a href="#work">Projects</a><a href="#practice">Practice</a><a href="#about">About</a></nav>
  </header></>
}
export function Footer() {
  return <footer className="foot wrap"><div><span className="micro">Correspondence</span><h2>Get in touch.</h2></div>
    <div className="footlinks"><a href="mailto:pablo.de.la.cruz.pro@gmail.com">Email Pablo</a><a href="https://www.linkedin.com/in/pdelac01/">LinkedIn</a><a href="https://github.com/pablodcruz">GitHub</a></div>
    <div className="colophon"><span>© 2026 Pablo De La Cruz · Independent projects</span><a href="#top">Back to top ↑</a></div>
  </footer>
}
