import React, { useRef } from "react";

const App = () => {
  const inputRef = useRef(null);

  function handleFocus() {
    console.log(inputRef);           // { current: input }
    console.log(inputRef.current);   // input element
    inputRef.current.focus();        // focus input
    console.log(inputRef.current.value); // input value
  }

  return (
    <div>
      <input type="text" ref={inputRef} />
      <button onClick={handleFocus}>Search</button>
    </div>
  );
};

export default App;