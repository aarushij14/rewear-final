import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/">👗 ReWear</Link>
      </div>
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/wardrobe">My Wardrobe</Link>
        <Link to="/swap">Swap Board</Link>
        <Link to="/guide">Material Guide</Link>
      </nav>
    </header>
  );
}

export default NavBar;
