import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  const location = useLocation();
  const getTitle = () => {
    switch (location.pathname) {
      case '/recent-searches':
        return 'Recent Searches';
      case '/about':
        return 'About';
      default:
        return 'Home';
    }
  };

  return (
    <div className="container">
      <h1 id="appTitle">{getTitle()}</h1>
      {children}
      <Outlet />
    </div>
  );
};

export default Layout;