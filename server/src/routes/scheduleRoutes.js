import express from "express";

import protect from "../middlewares/authMiddleware.js";

import { ownerOnly } from "../middlewares/ownerMiddleware.js";

import {
  saveSchedule,
  getMySchedule,
  getShopSchedule,
} from "../controllers/scheduleController.js";

const router = express.Router();

router.get("/owner", protect, ownerOnly, getMySchedule);

router.post("/owner", protect, ownerOnly, saveSchedule);

router.get("/shop/:shopId", getShopSchedule);

export default router;
