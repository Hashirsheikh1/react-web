import React from "react";
import "./App.css";
import cake from "./assets/cakee.jpg"; 

function App() {
  return (
    <div className="hero">
      <nav className="navbar">
        <div className="nav-left">
          <div className="menu-icon">☰</div>
          <div className="logo">
            <span className="logo-title">BAKERY</span>
            <span className="logo-sub">boutique</span>
          </div>
        </div>

        <ul className="nav-links">
          <li>VIENNER</li>
          <li>LIECEURS</li>
          <li>HOUSES</li>
        </ul>

        <button className="nav-btn">MAIN TO ART</button>
      </nav>

      <div className="hero-content">
        <p className="small-title">ÉLÉGANT</p>
        <h1>BAKERY</h1>
        <p className="sub-title">TAGLINES</p>
        <button className="hero-btn">MAIN TO ART</button>
      </div>

      <div className="dots">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <img src={cake} alt="cake" className="hero-img" />
      <div className="overlay"></div>
    </div>
  );
}

export default App;