const db = require("../db/conn");

exports.createEmployee = (data, callback) => {
  const sql = "INSERT INTO employees SET ?";
  db.query(sql, data, callback);
};

exports.getEmployees = (callback) => {
  db.query("SELECT * FROM employees", callback);
};

exports.getEmployeeById = (id, callback) => {
  db.query("SELECT * FROM employees WHERE id = ?", [id], callback);
};

exports.updateEmployee = (id, data, callback) => {
  db.query("UPDATE employees SET ? WHERE id = ?", [data, id], callback);
};

exports.deleteEmployee = (id, callback) => {
  db.query("DELETE FROM employees WHERE id = ?", [id], callback);
};
