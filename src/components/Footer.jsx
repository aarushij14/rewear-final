import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>👗 ReWear — Fight Fashion Waste, One Garment at a Time</p>
        <p>© 2026 Aarushi Jain. All rights reserved.</p>
        <p>
          <Link to="/">Home</Link> |{' '}
          <Link to="/wardrobe">Wardrobe</Link> |{' '}
          <Link to="/swap">Swap Board</Link> |{' '}
          <Link to="/guide">Material Guide</Link>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
