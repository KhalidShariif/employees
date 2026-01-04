const Employee = require("../model/employee.model");

exports.create = (req, res) => {
  Employee.createEmployee(req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Employee added", id: result.insertId });
  });
};

exports.findAll = (req, res) => {
  Employee.getEmployees((err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.findOne = (req, res) => {
  Employee.getEmployeeById(req.params.id, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows[0]);
  });
};

exports.update = (req, res) => {
  Employee.updateEmployee(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Employee updated" });
  });
};

exports.delete = (req, res) => {
  Employee.deleteEmployee(req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Employee deleted" });
  });
};
