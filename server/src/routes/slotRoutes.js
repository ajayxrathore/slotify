import express from "express";

import { generateSlots, getSlots } from "../controllers/slotController.js";

const router = express.Router();

router.post("/generate", generateSlots);

router.get("/", getSlots);

export default router;
