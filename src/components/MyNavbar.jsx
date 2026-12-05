import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../style/MyNavbar.css';

export default function MyNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <header className="site-header" onKeyDown={(event) => { if (event.key === 'Escape') { closeMenu(); document.getElementById('menu-toggle')?.focus(); } }}><div className="site-header-inner">
    <Link className="site-brand" to="/" onClick={closeMenu}>Rain Sun</Link>
    <button id="menu-toggle" className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}><span aria-hidden="true">☰</span></button>
    <nav id="main-navigation" className={menuOpen ? 'menu-open' : ''} aria-label="Main navigation"><a href="/#research" onClick={closeMenu}>Research</a><a href="/#projects" onClick={closeMenu}>Projects</a><a href="/#experience" onClick={closeMenu}>Experience</a><Link to="/photography" onClick={closeMenu}>Photography</Link></nav>
  </div></header>;
}
