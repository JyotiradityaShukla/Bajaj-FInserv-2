import express from "express";
import { postBFHL, healthCheck } from "../controllers/bfhl.controller.js";

const router = express.Router();

router.post("/bfhl", postBFHL);
router.get("/health", healthCheck);

export default router;
