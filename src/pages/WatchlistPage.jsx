import MovieGrid from "../components/MovieGrid";
import { useWatchlist } from "../context/WatchlistContext";

export default function WatchlistPage() {
  const { watchlist } = useWatchlist();

  return (
    <>
      <h2>Your Watchlist</h2>
      <MovieGrid movies={watchlist} />
    </>
  );
}
