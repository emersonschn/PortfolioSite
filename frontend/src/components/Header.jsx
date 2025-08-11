import React from 'react';
import './Header.css'; // Adjust if you move header styles to a separate file

const Header = () => (
  <header className="head-nav">
    <div className="title">Emerson Schnipke</div>
    <nav>
      <ul className="navbar-menu">
  <li><a href="/">About</a></li>
  <li><a href="/work">Portfolio</a></li>
  <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </header>
);

export default Header;
