import React, { useState } from "react";

import API from "../api/api";

import { Link }
from "react-router-dom";

const Register = () => {

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: ""
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/auth/register",
        formData
      );

      alert(
        "Registered Successfully"
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh"
      }}
    >

      <form onSubmit={handleSubmit}>

        <h2
          style={{
            textAlign: "center"
          }}
        >
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button type="submit">
          Register
        </button>

        <p
          style={{
            marginTop: "20px",
            textAlign: "center"
          }}
        >

          Already have an account?

          <Link
            to="/login"
            style={{
              color: "#ffcc70",
              marginLeft: "5px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Login
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Register;