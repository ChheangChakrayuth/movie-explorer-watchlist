import { createContext, useContext, useEffect, useMemo, useState } from "react";

const WatchlistContext = createContext(null);
const KEY = "movie_watchlist_v1";

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) setWatchlist(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const addMovie = (movie) => {
    setWatchlist((prev) => (prev.some((m) => m.id === movie.id) ? prev : [...prev, movie]));
  };

  const removeMovie = (id) => setWatchlist((prev) => prev.filter((m) => m.id !== id));
  const isSaved = (id) => watchlist.some((m) => m.id === id);

  const value = useMemo(() => ({ watchlist, addMovie, removeMovie, isSaved }), [watchlist]);

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error("useWatchlist must be used inside WatchlistProvider");
  return ctx;
}
