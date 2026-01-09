import { useState } from "react";

function SearchByName({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.github.com/search/users?q=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setResults(data.items || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-wrapper">
      {/* 🔍 Search bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p className="loading-text">Loading...</p>}

      {results.length > 0 && (
        <div className="search-results">
          {results.map((user) => (
            <div
              key={user.id}
              className="result-card"
              onClick={() => onSelect(user.login)}
            >
              <img src={user.avatar_url} alt="avatar" />
              <p>{user.login}</p>
              <a href={user.html_url} target="_blank" rel="noreferrer">
                View GitHub
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchByName;
