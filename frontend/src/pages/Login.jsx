import React, { useState } from "react";

import API from "../api/api";

import {
  Link,
  useNavigate
} from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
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

      const res = await API.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login Success");

      navigate("/");

    } catch (error) {

      console.log(error);

      alert("Invalid Credentials");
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
          Login
        </h2>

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
          Login
        </button>

        <p
          style={{
            marginTop: "20px",
            textAlign: "center"
          }}
        >
          New User?

          <Link
            to="/register"
            style={{
              color: "#ffcc70",
              marginLeft: "5px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Register Here
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Login;