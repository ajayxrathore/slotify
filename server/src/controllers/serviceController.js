import Shop from "../models/Shop.js";
import Service from "../models/Service.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createService = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });
  if (!shop) {
    throw new ApiError(404, "Create shop before adding services");
  }

  const service = await Service.create({
    ...req.body,
    shop: shop._id,
  });

  res.status(201).json(service);
});

export const getMyServices = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });

  if (!shop) {
    return res.json([]);
  }

  const services = await Service.find({
    shop: shop._id,
  });

  res.json(services);
});

export const updateService = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });

  if (!shop) {
    throw new ApiError(404, "Shop not found");
  }

  const service = await Service.findOne({
    _id: req.params.id,
    shop: shop._id,
  });

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  Object.assign(service, req.body);

  await service.save();

  res.json(service);
});

export const deleteService = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });

  if (!shop) {
    throw new ApiError(404, "Shop not found");
  }

  const service = await Service.findOne({
    _id: req.params.id,
    shop: shop._id,
  });

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  await service.deleteOne();

  res.json({
    message: "Service deleted successfully",
  });
});

export const getShopServices = asyncHandler(async (req, res) => {
  const services = await Service.find({
    shop: req.params.shopId,
    active: true,
  });

  res.json(services);
});
