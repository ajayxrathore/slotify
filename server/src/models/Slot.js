import mongoose from "mongoose";

const slotSchema = new mongoose.Schema(
  {
    shop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },

    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    startTime: {
      type: String,
      required: true,
    },

    endTime: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "AVAILABLE",
        "BOOKED",
        "LOCKED",
      ],
      default: "AVAILABLE",
    },
  },
  {
    timestamps: true,
  }
);

const Slot = mongoose.model(
  "Slot",
  slotSchema
);

export default Slot;
