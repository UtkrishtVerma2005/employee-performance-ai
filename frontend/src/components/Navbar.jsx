import React from "react";

import { Link }
from "react-router-dom";

const Navbar = () => {

  return (

    <div className="navbar">

      <h2>
        Employee Performance AI
      </h2>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>

        <Link to="/recommend">
          AI Recommendation
        </Link>

      </div>

    </div>
  );
};

export default Navbar;