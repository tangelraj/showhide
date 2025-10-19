// App.jsx
import React, { useState, useEffect } from "react";

/* 
==========================
 STEP-BY-STEP EXPLANATION
==========================

1️⃣ We create a Timer component that starts counting seconds when it mounts
   and stops automatically when it unmounts (using cleanup in useEffect).

2️⃣ The App component controls whether the Timer is shown or hidden.

3️⃣ Tailwind CSS is used for styling (make sure Tailwind is properly set up).

*/

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("⏱ Timer started");

    // Start counting every second
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup: stop timer when component unmounts
    return () => {
      clearInterval(interval);
      console.log("🛑 Timer stopped (component unmounted)");
    };
  }, []);

  return (
    <div className="max-w-md mx-auto bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-6 mt-6 text-center">
      <h2 className="text-2xl font-semibold text-gray-800">⏲ Timer Running</h2>
      <p className="mt-3 text-lg text-indigo-600 font-mono">{seconds}s</p>
      <p className="mt-2 text-sm text-gray-500">
        (Stops automatically when hidden)
      </p>
    </div>
  );
}

export default function App() {
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Show / Hide Timer</h1>

      <p className="text-gray-600 mb-6">
        Timer starts on mount and cleans up on unmount.
      </p>

      <button
        onClick={() => setShow((prev) => !prev)}
        className="px-6 py-2 rounded-full shadow-md text-white font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition"
      >
        {show ? "Hide Timer" : "Show Timer"}
      </button>

      {/* Conditional rendering (mount/unmount) */}
      {show && <Timer />}

      {!show && (
        <p className="mt-6 text-gray-500">
          Timer is hidden. Click <span className="font-semibold">Show Timer</span> to start.
        </p>
      )}
    </div>
  );
}
