import React from "react";
import "./Temperature.css";

const Temperature = ({ temp }) => {
  let tempLabel = "";
  let tempStyle = {};

  if (temp > 30) {
    tempLabel = "Hot";
    tempStyle = { color: "red" };
  } else if (temp < 15) {
    tempLabel = "Cold";
    tempStyle = { color: "blue" };
  } else {
    tempLabel = "Normal";
    tempStyle = { color: "green" };
  }

  // Inline styling for the container
  const containerStyle = {
    border: "2px solid #ccc",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    width: "200px",
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
  };

  return (
    <div style={containerStyle}>
      <h2>Temperature: {temp}°C</h2>
      <p className="temp-label" style={tempStyle}>{tempLabel}</p>
    </div>
  );
};

export default Temperature;
