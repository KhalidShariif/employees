const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();   // 👈 app MUST be defined first

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const employeeRoutes = require("./routes/employee.routes");
app.use("/api/employees", employeeRoutes);

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
