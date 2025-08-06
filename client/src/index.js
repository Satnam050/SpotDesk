import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Hero from "./components/Hero";

// Your main App component
const App = () => {
  return (
    <>
      <Hero />
    </>
  );
};

// Get the root element
const rootElement = document.getElementById("root");

// Create root and render
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
