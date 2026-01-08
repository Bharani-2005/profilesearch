import { useState } from "react";

function Search({ onSearch }) {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    if (value.trim()) {
      onSearch(value);
      setValue("");
    }
  };

  return (
    <div className="search">
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default Search;
