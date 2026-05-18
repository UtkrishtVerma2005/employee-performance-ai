import React from "react";

const EmployeeList = ({
  employees
}) => {

  return (

    <div
      style={{
        width: "60%",
        margin: "auto"
      }}
    >

      <h2
        style={{
          marginTop: "30px"
        }}
      >
        Employees
      </h2>

      {
        employees.map((emp) => (

          <div
            key={emp._id}
            className="employee-card"
          >

            <h3>
              {emp.name}
            </h3>

            <p>
              <strong>
                Department:
              </strong>

              {" "}
              {emp.department}
            </p>

            <p>
              <strong>
                Skills:
              </strong>

              {" "}
              {
                emp.skills.join(", ")
              }
            </p>

            <p>
              <strong>
                Performance Score:
              </strong>

              {" "}
              {emp.performanceScore}
            </p>

            <p>
              <strong>
                Experience:
              </strong>

              {" "}
              {emp.experience} Years
            </p>

          </div>
        ))
      }

    </div>
  );
};

export default EmployeeList;