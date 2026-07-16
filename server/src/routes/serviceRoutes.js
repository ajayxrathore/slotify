import express from "express";

import protect from "../middlewares/authMiddleware.js";

import { ownerOnly } from "../middlewares/ownerMiddleware.js";

import {
  createService,
  getMyServices,
  updateService,
  deleteService,
  getShopServices,
} from "../controllers/serviceController.js";

const router = express.Router();

router.get("/owner", protect, ownerOnly, getMyServices);

router.post("/", protect, ownerOnly, createService);

router.put("/:id", protect, ownerOnly, updateService);

router.delete("/:id", protect, ownerOnly, deleteService);

router.get("/shop/:shopId", getShopServices);

export default router;
