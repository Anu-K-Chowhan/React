import React from 'react';
import Child from './Child';
import useModel from './useModel'; // Ensure this filename matches exactly

const App = () => {
  // Fixed: Changed handleOpen.handleClose to handleOpen, handleClose
  const { open, handleOpen, handleClose } = useModel();

  return (
    <div>
      <h1>App</h1>
      <button onClick={handleOpen}>Open</button>
      
      {open && (
        <div style={{ border: '1px solid black', padding: '10px', marginTop: '10px' }}>
          <p>Hii! This message is from the App Component</p>
          <button onClick={handleClose}>Close</button>
        </div>
      )}

      <hr />
      <Child />
    </div>
  );
};

export default App;