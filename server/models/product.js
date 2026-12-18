import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Product category is required"],
      enum: [
        "Vegetables",
        "Fruits",
        "Grains",
        "Pulses",
        "Dairy",
        "Other",
      ],
    },

    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0.01, "Price must be greater than zero"],
    },

    quantity: {
      type: Number,
      required: [true, "Product quantity is required"],
      min: [0.01, "Quantity must be greater than zero"],
    },

    unit: {
      type: String,
      enum: ["kg", "quintal", "tonne", "piece", "litre"],
      default: "kg",
    },

    location: {
      type: String,
      required: [true, "Product location is required"],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
