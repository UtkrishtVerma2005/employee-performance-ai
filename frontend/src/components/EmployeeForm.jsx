import React, { useState } from "react";

import API from "../api/api";

const EmployeeForm = ({
  fetchEmployees
}) => {

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      department: "",
      skills: "",
      performanceScore: "",
      experience: ""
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
        "/employees",
        {
          ...formData,
          skills:
          formData.skills.split(",")
        }
      );

      alert("Employee Added");

      fetchEmployees();

      setFormData({
        name: "",
        email: "",
        department: "",
        skills: "",
        performanceScore: "",
        experience: ""
      });

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
      />

      <input
        type="text"
        name="skills"
        placeholder="React, Node"
        value={formData.skills}
        onChange={handleChange}
      />

      <input
        type="number"
        name="performanceScore"
        placeholder="Performance Score"
        value={formData.performanceScore}
        onChange={handleChange}
      />

      <input
        type="number"
        name="experience"
        placeholder="Experience"
        value={formData.experience}
        onChange={handleChange}
      />

      <button type="submit">
        Add Employee
      </button>

    </form>
  );
};

export default EmployeeForm;