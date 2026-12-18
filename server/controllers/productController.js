import Product from "../models/product.js";

// Add a new product
export const addProduct = async (req, res) => {
  try {
    if (req.user?.role !== "farmer") {
      return res.status(403).json({
        success: false,
        message: "Only farmers can add products.",
      });
    }

    const {
      name,
      category,
      price,
      quantity,
      unit,
      location,
      description,
    } = req.body;

    if (
      !name?.trim() ||
      !category ||
      price === undefined ||
      quantity === undefined ||
      !location?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required product details.",
      });
    }

    if (
      !Number.isFinite(Number(price)) ||
      !Number.isFinite(Number(quantity)) ||
      Number(price) <= 0 ||
      Number(quantity) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Price and quantity must be greater than zero.",
      });
    }

    const product = await Product.create({
      name: name.trim(),
      category,
      price: Number(price),
      quantity: Number(quantity),
      unit: unit || "kg",
      location: location.trim(),
      description: description || "",
      image: req.file ? `/uploads/${req.file.filename}` : "",
      farmer: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully.",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to add product.",
    });
  }
};

// Get products belonging to logged-in farmer
export const getMyProducts = async (req, res) => {
  try {
    if (req.user?.role !== "farmer") {
      return res.status(403).json({
        success: false,
        message: "Only farmers can view their products.",
      });
    }

    const products = await Product.find({
      farmer: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to fetch products.",
    });
  }
};

// Get all products for Marketplace
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("farmer", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to fetch products.",
    });
  }
};

// Update product image
export const updateProductImage = async (req, res) => {
  try {
    if (req.user?.role !== "farmer") {
      return res.status(403).json({
        success: false,
        message: "Only farmers can update product images.",
      });
    }

    const product = await Product.findOne({
      _id: req.params.id,
      farmer: req.user.id,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image.",
      });
    }

    product.image = `/uploads/${req.file.filename}`;

    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product image updated successfully.",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Unable to update product image.",
    });
  }
};
