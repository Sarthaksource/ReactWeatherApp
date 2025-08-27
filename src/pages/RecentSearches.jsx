import React from 'react';
import Navbar from '../components/Navbar';
import { useRecentSearches } from '../hooks/useRecentSearches';

const RecentSearches = () => {
  const { searches } = useRecentSearches();

  return (
    <>
      <div className="nav">
        <Navbar />
      </div>
      <div className="main design1">
        {searches.length > 0 ? (
          searches.map((search, index) => (
            <div key={index} className="search-item">
              {search.toUpperCase()}
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center' }}>No recent searches yet.</p>
        )}
      </div>
    </>
  );
};

export default RecentSearches;