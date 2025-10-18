import React from "react";

function Header() {
  return (
    <header className="header">
      <h1 aria-label="Little Lemon Restaurant">🍋 Little Lemon</h1>
      <nav>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#bookings">Bookings</a></li>
          <li><a href="#menu">Menu</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
