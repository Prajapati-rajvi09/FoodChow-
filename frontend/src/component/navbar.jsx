import { Link } from 'react-router-dom';
import './navbar.css';

function Navbar() { 
  return (
    <nav className="sub-menu-bar">
      <ul className="menu-list">
        <li><Link to="/">Main Menu</Link></li>
        <li><Link to="/breakfast">BreakFast</Link></li>
        <li><Link to="/lunch">Lunch</Link></li>
        <li><Link to="/dinner">Dinner</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;