import './Navbar.css';

import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="welcome-message">
          <h2>Welcome to Our Amazing Store!</h2>
          <p>Discover incredible products at unbeatable prices</p>
        </div>
        <div className="header-actions">
          <ul className="menu">
            <li className="menu-item">
              <Link to="/home">Home</Link>
            </li>

            <li className="menu-item">
              <Link to="/catalog">Catalog</Link>
            </li>

            <li className="menu-item">
              <Link to="/about">About</Link>
            </li>

            <li className="menu-item">
              <Link to="/contact">Contact us</Link>
            </li>

            <li className="menu-item">
              <Link to="/admin">Admin</Link>
            </li>
          </ul>

          {/* <div className="search-bar">
            <input type="text" placeholder="Search products..." className="search-input" />
            <button className="search-button">🔍</button>
          </div> */}
          <div className="cart-icon">
            <Link to="/cart" className="menu-item">
              <span className="cart-symbol">🛒</span>
              <span className="cart-count">0</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

// export new things
export default Header;

/**
 *
 * Create a Contact page
 * should display a h1 with some text
 * what ever else you want to add to the page
 *
 *
 * - create the files (jsx, css)
 * - create a route on app.jsx  (/contact)
 * - create a menu item for Contact
 *
 */
