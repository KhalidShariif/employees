const express = require("express");
const router = express.Router();
const employeeController = require("../controller/employee.controller");

router.post("/add", employeeController.create);
router.get("/", employeeController.findAll);
router.get("/:id", employeeController.findOne);
router.put("/:id", employeeController.update);
router.delete("/:id", employeeController.delete);

module.exports = router;
