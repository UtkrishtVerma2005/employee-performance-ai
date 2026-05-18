const express = require("express");

const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");

const employeeRoutes = require("./routes/employeeRoutes");

const authRoutes = require("./routes/authRoutes");

const aiRoutes = require("./routes/aiRoutes");


const app = express();


// Database Connection
connectDB();


// Middleware
app.use(cors());

app.use(express.json());


// Routes
app.use("/api/employees", employeeRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/ai", aiRoutes);


// Default Route
app.get("/", (req, res) => {

  res.send("API Running Successfully");

});


// Server
const PORT = 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});