import { useState, useEffect, useCallback } from 'react';

const RECENT_SEARCHES_KEY = 'recentSearches';

export const useRecentSearches = () => {
  const [searches, setSearches] = useState([]);

  useEffect(() => {
    const storedSearches = JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY)) || [];
    setSearches(storedSearches);
  }, []);

  const addSearch = useCallback((city) => {
    const normalizedCity = city.trim().toLowerCase();
    
    if (!normalizedCity) return;

    setSearches((prevSearches) => {
      const filteredSearches = prevSearches.filter(
        (prevCity) => prevCity.toLowerCase() !== normalizedCity
      );
      
      const updatedSearches = [city.trim(), ...filteredSearches];
      
      const finalSearches = updatedSearches.slice(0, 10);
      
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(finalSearches));
      return finalSearches;
    });
  }, []);

  return { searches, addSearch };
};