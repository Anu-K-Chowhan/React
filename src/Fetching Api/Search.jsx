import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  async function fetchData() {
    try {
      const result = await fetch(
        `https://dummyjson.com/recipes/search?q=${search}`
      );
      const data = await result.json();
      setSuggestions(data.recipes);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (search.length > 3) {
      fetchData();
    } else {
      setSuggestions([]);
    }
  }, [search]);

  return (
    <div>
      <input
        type="text"
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search data here"
      />

      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((item) => (
            <div key={item.id} className="suggestion-item">
              {item.name}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App