import { NavLink } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

export default function Navbar() {
  const { watchlist } = useWatchlist();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <h1>🎬 Movie Explorer</h1>
        <nav>
          <NavLink to="/">Discover</NavLink>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/watchlist">Watchlist ({watchlist.length})</NavLink>
        </nav>
      </div>
    </header>
  );
}
