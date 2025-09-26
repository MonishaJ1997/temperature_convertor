import React from "react";
import Temperature from "./components/Temperature.jsx";

const App = () => {
  // Full screen container styling
  const appStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",      // center horizontally
    justifyContent: "center",  // center vertically
    minHeight: "100vh",        // full viewport height
    backgroundColor: "#f0f0f0",
    fontFamily: "Arial, sans-serif",
  };

  return (
    <div style={appStyle}>
      <h1>Temperature Display</h1>
      {/* Test different temperatures */}
      <Temperature temp={35} />
      <Temperature temp={10} />
      <Temperature temp={22} />
    </div>
  );
};

export default App;
