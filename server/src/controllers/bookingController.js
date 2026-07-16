import Booking from "../models/Booking.js";
import Slot from "../models/Slot.js";
import { getIO } from "../socket/socket.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createBooking = asyncHandler(async (req, res) => {
  const { slotId } = req.body;
  if (!slotId) {
    throw new ApiError(400, "Slot is required");
  }

  const slot = await Slot.findOneAndUpdate(
    {
      _id: slotId,
      status: "AVAILABLE",
    },
    {
      status: "BOOKED",
    },
    {
      new: true,
    },
  );

  if (!slot) {
    throw new ApiError(400, "Slot already booked");
  }

  const booking = await Booking.create({
    customer: req.user.id,
    shop: slot.shop,
    service: slot.service,
    slot: slot._id,
    bookingDate: slot.date,
  });

  const io = getIO();

  io.to(slot.shop.toString()).emit("slot-booked", {
    slotId: slot._id,
    serviceId: slot.service,
    shopId: slot.shop,
    date: slot.date,
  });

  res.status(201).json(booking);
});

export const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({
    customer: req.user.id,
  })
    .populate("service")
    .populate("slot");

  res.json(bookings);
});

export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  if (String(booking.customer) !== req.user.id) {
    throw new ApiError(403, "Unauthorized");
  }

  booking.status = "CANCELLED";

  await booking.save();

  const slot = await Slot.findById(booking.slot);

  if (slot) {
    slot.status = "AVAILABLE";
    await slot.save();
  }

  res.json({
    message: "Booking cancelled",
  });
});
