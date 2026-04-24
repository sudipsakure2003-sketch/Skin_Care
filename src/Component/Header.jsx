import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css';

const Header = ({ cartCount }) => {
  return (
     <nav className="navbar">
        <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/login">Login</Link></li>

            {/* Cart Button */}
            <li className="cart-link">
              <Link to="/cart">
                🛒 Cart 
                {cartCount > 0 && (
                  <span className="cart-count">{cartCount}</span>
                )}
              </Link>
            </li>
        </ul>
     </nav>
  )
}

export default Header