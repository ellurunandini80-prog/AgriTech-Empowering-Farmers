import mongoose from "mongoose";

const landSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    acres: {
      type: Number,
      required: true,
      min: 0.1,
    },
    soil: {
      type: String,
      required: true,
    },
    water: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    landowner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["Available", "Leased"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

const Land = mongoose.model("Land", landSchema);

export default Land;
