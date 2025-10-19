// App.js
import React, { useState } from 'react';
import Timer from './Timer';

function App() {
  const [show, setShow] = useState(false);

  return (
    <div className="text-center mt-5">
      <h1>🕒 Show / Hide Timer Example</h1>
      <button 
        onClick={() => setShow(prev => !prev)} 
        className="btn btn-primary mt-3"
      >
        {show ? "Hide Timer" : "Show Timer"}
      </button>

      <div className="mt-4">
        {show && <Timer />} {/* Timer mounts/unmounts here */}
      </div>
    </div>
  );
}

export default App;
