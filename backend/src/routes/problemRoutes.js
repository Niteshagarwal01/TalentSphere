import express from "express";
import { getAllProblems, getProblemById, refreshProblems } from "../controllers/problemController.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.get("/", protectRoute, getAllProblems);
router.get("/refresh", protectRoute, refreshProblems);
router.get("/:id", protectRoute, getProblemById);

export default router;
