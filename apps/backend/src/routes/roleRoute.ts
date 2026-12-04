import { Router } from "express";
import * as roleController from "../controllers/roleController";
import { validateCreateRole } from "../validations/roleValidation";
import { requireAdmin } from "../middleware/requireAdmin";
requireAdmin;

export const roleRoutes = Router();

roleRoutes.get("/", roleController.getAllRoles);

roleRoutes.get("/titles", roleController.getRoleNames);

roleRoutes.post("/", requireAdmin, validateCreateRole, roleController.addRole);
