import React, {
  useEffect,
  useState
} from "react";

import Navbar
from "../components/Navbar";

import EmployeeForm
from "../components/EmployeeForm";

import EmployeeList
from "../components/EmployeeList";

import API from "../api/api";

const Home = () => {

  const [employees, setEmployees] =
    useState([]);

  const fetchEmployees =
    async () => {

      try {

        const res =
          await API.get("/employees");

        setEmployees(res.data);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchEmployees();

  }, []);

  return (

    <div className="container">

      <Navbar />

      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px"
        }}
      >
        Employee Management System
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center"
        }}
      >

        <EmployeeForm
          fetchEmployees={
            fetchEmployees
          }
        />

      </div>

      <EmployeeList
        employees={employees}
      />

    </div>
  );
};

export default Home;