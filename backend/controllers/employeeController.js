const Employee = require("../models/Employee");


// Add Employee
const addEmployee = async (req, res) => {

  try {

    const employee = await Employee.create(req.body);

    res.status(201).json({
      success: true,
      employee
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Get All Employees
const getEmployees = async (req, res) => {

  try {

    const employees = await Employee.find();

    res.status(200).json(employees);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// Search Employee
const searchEmployee = async (req, res) => {

  try {

    const department = req.query.department;

    const employees = await Employee.find({
      department: department
    });

    res.status(200).json(employees);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// Update Employee
const updateEmployee = async (req, res) => {

  try {

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(employee);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// Delete Employee
const deleteEmployee = async (req, res) => {

  try {

    await Employee.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Employee Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  addEmployee,
  getEmployees,
  searchEmployee,
  updateEmployee,
  deleteEmployee
};