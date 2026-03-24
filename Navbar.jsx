import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <div className="navbar-wrapper">
      {/* Navbar itself */}
      <div className="navbar">
        <NavLink to="/" className="nav-item">
          Home
        </NavLink>
        <NavLink to="/score" className="nav-item">
          Scoreboard
        </NavLink>
        <NavLink to="/profile" className="nav-item">
          Profile
        </NavLink>
      </div>

      {/* Moving Cartoon with tooltip */}
      <div className="bee-wrapper">
        <img
          src="https://cdn.pixabay.com/animation/2024/05/18/20/35/20-35-21-568_512.gif"
          alt="Cartoon Character"
          className="navbar-cartoon"
        />
        <div className="bee-info">
          Bees play a vital role in pollination, supporting biodiversity and
          food crops. Protecting their habitats helps combat climate change
          and ensures a healthier planet for all living beings.
        </div>
      </div>
    </div>
  );
}

export default Navbar;
