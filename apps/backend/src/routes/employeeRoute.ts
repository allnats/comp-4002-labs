import { Router } from "express";
import * as employeeController from "../controllers/employeeController";
import {
  validateCreateEmployee,
  validateGetDepartmentEmployees,
} from "../validations/employeeValidation";

// import { requireUser } from "../middleware/requireUser";
import { requireAdmin } from "../middleware/requireAdmin";

export const employeeRoutes = Router();

employeeRoutes.get("/", employeeController.getAllDepartments);

employeeRoutes.get("/departments", employeeController.getDeparmentNames);

employeeRoutes.get(
  "/department/:department",
  validateGetDepartmentEmployees,
  employeeController.getDepartmentEmployees,
);

employeeRoutes.post(
  "/",
  requireAdmin,
  validateCreateEmployee,
  employeeController.createEmployee,
);
