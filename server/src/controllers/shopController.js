import Shop from "../models/Shop.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createShop = asyncHandler(async (req, res) => {
  const existingShop = await Shop.findOne({
    owner: req.user.id,
  });

  if (existingShop) {
    throw new ApiError(400, "Owner already has a shop");
  }

  const shop = await Shop.create({
    ...req.body,
    owner: req.user.id,
  });

  res.status(201).json(shop);
});

export const getAllShops = asyncHandler(async (req, res) => {
  const shops = await Shop.find();

  res.json(shops);
});

export const getShopById = asyncHandler(async (req, res) => {
  const shop = await Shop.findById(req.params.id);

  if (!shop) {
    throw new ApiError(404, "Shop not found");
  }

  res.json(shop);
});

export const getMyShop = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });

  res.json(shop);
});

export const updateMyShop = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });

  if (!shop) {
    throw new ApiError(404, "Shop not found");
  }

  Object.assign(shop, req.body);

  await shop.save();

  res.json(shop);
});
