import { Router } from "express";
import * as employeeController from "../controllers/employeeController";
import {
  validateCreateEmployee,
  validateGetDepartmentEmployees,
} from "../validations/employeeValidation";

import { requireUser } from "../middleware/requireUser";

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
  requireUser,
  validateCreateEmployee,
  employeeController.createEmployee,
);
