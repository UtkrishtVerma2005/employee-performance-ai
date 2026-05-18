import React, {
  useEffect,
  useState
} from "react";

import API from "../api/api";

import RecommendationCard
from "../components/RecommendationCard";

const RecommendationPage = () => {

  const [employees, setEmployees] =
    useState([]);

  const [selectedEmployee,
    setSelectedEmployee] =
    useState("");

  const [result, setResult] =
    useState("");

  useEffect(() => {

    fetchEmployees();

  }, []);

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

  const getRecommendation =
    async () => {

      try {

        const employee =
          employees.find(
            (emp) =>
            emp._id ===
            selectedEmployee
          );

        const res = await API.post(
          "/ai/recommend",
          employee
        );

        setResult(res.data.result);

      } catch (error) {

        console.log(error);
      }
    };

  return (

    <div className="container">

      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px"
        }}
      >
        AI Recommendation
      </h1>

      <div
        style={{
          width: "400px",
          margin: "auto"
        }}
      >

        <select
          value={selectedEmployee}
          onChange={(e) =>
            setSelectedEmployee(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            marginBottom: "20px"
          }}
        >

          <option value="">
            Select Employee
          </option>

          {
            employees.map((emp) => (

              <option
                key={emp._id}
                value={emp._id}
              >
                {emp.name}
              </option>
            ))
          }

        </select>

        <button
          onClick={
            getRecommendation
          }
        >
          Generate Recommendation
        </button>

      </div>

      <br />

      {
        result &&
        <RecommendationCard
          result={result}
        />
      }

    </div>
  );
};

export default RecommendationPage;