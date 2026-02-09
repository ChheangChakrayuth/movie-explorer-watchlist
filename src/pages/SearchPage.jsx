import { useState } from "react";
import { assertApiKey, searchMovies } from "../api/tmdb";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function SearchPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSearch = async (query) => {
    setLoading(true);
    setError("");
    try {
      assertApiKey();
      const data = await searchMovies(query);
      setMovies(data.results || []);
    } catch (e) {
      setError(e.message || "Search failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2>Search Movies</h2>
      <SearchBar onSearch={onSearch} />
      {loading && <LoadingSpinner label="Searching..." />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && <MovieGrid movies={movies} />}
    </>
  );
}
