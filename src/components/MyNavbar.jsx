import { Link } from 'react-router-dom';
import '../style/MyNavbar.css';

export default function MyNavbar() {
  return <header className="site-header"><div className="site-header-inner">
    <Link className="site-brand" to="/">Rain Sun</Link>
    <nav aria-label="Main navigation"><a href="/#research">Research</a><a href="/#projects">Projects</a><a href="/#experience">Experience</a><Link to="/photography">Photography</Link></nav>
  </div></header>;
}
