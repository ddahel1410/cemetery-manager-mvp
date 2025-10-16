import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('cemetery_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('cemetery_recent');
    return saved ? JSON.parse(saved) : [];
  });

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cemetery_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Save recently viewed to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cemetery_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const toggleFavorite = useCallback((recordId) => {
    setFavorites(prev => {
      if (prev.includes(recordId)) {
        return prev.filter(id => id !== recordId);
      } else {
        return [...prev, recordId];
      }
    });
  }, []);

  const isFavorite = useCallback((recordId) => {
    return favorites.includes(recordId);
  }, [favorites]);

  const addToRecentlyViewed = useCallback((recordId) => {
    setRecentlyViewed(prev => {
      // Remove if already exists
      const filtered = prev.filter(id => id !== recordId);
      // Add to beginning, keep only last 10
      return [recordId, ...filtered].slice(0, 10);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewed([]);
    localStorage.removeItem('cemetery_recent');
  }, []);

  return (
    <FavoritesContext.Provider value={{ 
      favorites, 
      toggleFavorite, 
      isFavorite,
      recentlyViewed,
      addToRecentlyViewed,
      clearRecentlyViewed
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};


