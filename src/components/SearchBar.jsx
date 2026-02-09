import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setFeedback("Please enter a movie title.");
      return;
    }

    if (trimmed.length < 2) {
      setFeedback("Use at least 2 characters for better results.");
      return;
    }

    setFeedback("");
    onSearch(trimmed);
  };

  return (
    <>
      <form onSubmit={submit} className="search-form" noValidate>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movie title..."
          aria-label="Movie title"
        />
        <button type="submit">Search</button>
      </form>
      {feedback ? <p className="helper-text">{feedback}</p> : null}
    </>
  );
}
