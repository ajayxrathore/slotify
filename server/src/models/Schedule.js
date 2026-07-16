import mongoose from "mongoose";

const daySchema = new mongoose.Schema(
  {
    isOpen: {
      type: Boolean,
      default: false,
    },

    open: {
      type: String,
      default: "",
    },

    close: {
      type: String,
      default: "",
    },
  },
  {
    _id: false,
  },
);

const scheduleSchema = new mongoose.Schema(
  {
    shop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      unique: true,
    },

    monday: daySchema,

    tuesday: daySchema,

    wednesday: daySchema,

    thursday: daySchema,

    friday: daySchema,

    saturday: daySchema,

    sunday: daySchema,
  },
  {
    timestamps: true,
  },
);

const Schedule = mongoose.model("Schedule", scheduleSchema);

export default Schedule;
