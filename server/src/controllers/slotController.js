import Service from "../models/Service.js";
import Schedule from "../models/Schedule.js";
import Slot from "../models/Slot.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const getDayName = (date) => {
  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  return days[new Date(date).getDay()];
};

export const generateSlots = asyncHandler(async (req, res) => {
  const { serviceId, date } = req.body;

  if (!serviceId || !date) {
    throw new ApiError(400, "Service and date are required");
  }

  const existing = await Slot.find({
    service: serviceId,
    date,
  });

  if (existing.length > 0) {
    return res.json(existing);
  }

  const service = await Service.findById(serviceId);

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  const schedule = await Schedule.findOne({
    shop: service.shop,
  });

  if (!schedule) {
    throw new ApiError(404, "Schedule not found");
  }

  const dayName = getDayName(date);
  const daySchedule = schedule[dayName];

  if (!daySchedule || !daySchedule.isOpen) {
    return res.json([]);
  }

  const duration = service.durationMinutes;
  const [openHour, openMin] = daySchedule.open.split(":").map(Number);
  const [closeHour, closeMin] = daySchedule.close.split(":").map(Number);

  let current = openHour * 60 + openMin;
  const close = closeHour * 60 + closeMin;
  const slots = [];

  while (current + duration <= close) {
    const startHour = Math.floor(current / 60);
    const startMinute = current % 60;
    const end = current + duration;
    const endHour = Math.floor(end / 60);
    const endMinute = end % 60;

    const slot = await Slot.create({
      shop: service.shop,
      service: service._id,
      date,
      startTime: `${String(startHour).padStart(2, "0")}:${String(
        startMinute
      ).padStart(2, "0")}`,
      endTime: `${String(endHour).padStart(2, "0")}:${String(
        endMinute
      ).padStart(2, "0")}`,
    });

    slots.push(slot);
    current += duration;
  }

  res.json(slots);
});

export const getSlots = asyncHandler(async (req, res) => {
  const { serviceId, date } = req.query;

  if (!serviceId || !date) {
    throw new ApiError(400, "Service and date are required");
  }

  const slots = await Slot.find({
    service: serviceId,
    date,
    status: "AVAILABLE",
  });

  res.json(slots);
});
