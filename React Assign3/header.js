import React from 'react';
import './Header.css'; 
// Logo Component
const Logo = () => (
  <div className="logo">
    <img src="/logo.png" alt="Company Logo" />
    <span>BrandName</span>
  </div>
);

// Search Bar Component
const SearchBar = () => (
  <div className="search-bar">
    <input type="text" placeholder="Search..." />
    <button type="submit">🔍</button>
  </div>
);

// User Icon Component
const UserIcon = () => (
  <div className="user-icon">
    <img src="/user-avatar.png" alt="User" />
  </div>
);

// Main Header Component
const Header = () => {
  return (
    <header className="header">
      <Logo />
      <SearchBar />
      <UserIcon />
    </header>
  );
};

export default Header;