import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <div id="navbar">
      <NavLink 
        to="/" 
        className={({ isActive }) => `nav-button ${isActive ? "active" : ""}`}
      >
        Home
      </NavLink>
      <NavLink 
        to="/recent-searches" 
        className={({ isActive }) => `nav-button ${isActive ? "active" : ""}`}
      >
        Recent Searches
      </NavLink>
      <NavLink 
        to="/about" 
        className={({ isActive }) => `nav-button ${isActive ? "active" : ""}`}
      >
        About
      </NavLink>
    </div>
  );
};

export default Navbar;