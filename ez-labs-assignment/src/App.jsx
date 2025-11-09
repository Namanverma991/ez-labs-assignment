import React from "react";
import Background from "./components/Background";
import ContactForm from "./components/ContactForm";
import "./App.css";

const App = () => {
  return (
    <div className="App">
      <Background />
      <div className="content">
        <header className="hero">
          <h1 className="hero-title">Welcome to EZ Labs</h1>
          <p className="hero-subtitle">Front-End Magic in Motion</p>
        </header>
        <ContactForm />
      </div>
    </div>
  );
};

export default App;
