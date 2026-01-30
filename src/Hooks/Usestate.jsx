import React, { useEffect, useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // Update document title when count changes
  useEffect(() => {
    document.title = `${count}`;
  },);

  // Increment counter
  const handleClick = () => {
    setCount(count + 1);
  };

  // Dark mode
  const handleDarkMode = () => {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{count}</h1>

      <button onClick={handleClick}>Increment</button>
      <button onClick={handleDarkMode} style={{ marginLeft: "10px" }}>
        Dark
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h2>My Name is {name}</h2>
    </div>
  );
};

export default App;