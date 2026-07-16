import Shop from "../models/Shop.js";
import Schedule from "../models/Schedule.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const saveSchedule = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });
  if (!shop) {
    throw new ApiError(404, "Shop not found");
  }

  let schedule = await Schedule.findOne({
    shop: shop._id,
  });

  if (!schedule) {
    schedule = await Schedule.create({
      shop: shop._id,
      ...req.body,
    });
  } else {
    Object.assign(schedule, req.body);

    await schedule.save();
  }

  res.json(schedule);
});

export const getMySchedule = asyncHandler(async (req, res) => {
  const shop = await Shop.findOne({
    owner: req.user.id,
  });

  if (!shop) {
    return res.json(null);
  }

  const schedule = await Schedule.findOne({
    shop: shop._id,
  });

  res.json(schedule);
});

export const getShopSchedule = asyncHandler(async (req, res) => {
  const schedule = await Schedule.findOne({
    shop: req.params.shopId,
  });

  res.json(schedule);
});
