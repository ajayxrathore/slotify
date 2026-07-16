import express from "express";

import {
  createShop,
  getAllShops,
  getShopById,
  getMyShop,
  updateMyShop,
} from "../controllers/shopController.js";

import protect from "../middlewares/authMiddleware.js";

import { ownerOnly } from "../middlewares/ownerMiddleware.js";

const router = express.Router();

router.get("/", getAllShops);

router.get("/owner/me", protect, ownerOnly, getMyShop);

router.put("/owner/me", protect, ownerOnly, updateMyShop);

router.post("/", protect, ownerOnly, createShop);

router.get("/:id", getShopById);

export default router;
