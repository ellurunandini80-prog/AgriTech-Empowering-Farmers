
import Order from "../models/Order.js";
import Product from "../models/product.js";

// Place a new order - CUSTOMER ONLY
export const createOrder = async (req, res) => {
  try {
    // Verify customer role
    if (req.user?.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Only customers can place orders.",
      });
    }

    const { productId, quantity, deliveryAddress } = req.body;

    if (!productId || !quantity || !deliveryAddress?.trim()) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide product, quantity and delivery address",
      });
    }

    const requestedQuantity = Number(quantity);

    if (
      !Number.isFinite(requestedQuantity) ||
      requestedQuantity <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid quantity",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (product.farmer.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot order your own product",
      });
    }

    if (requestedQuantity > product.quantity) {
      return res.status(400).json({
        success: false,
        message: "Insufficient product stock",
      });
    }

    const order = await Order.create({
      customer: req.user.id,
      farmer: product.farmer,
      product: product._id,
      quantity: requestedQuantity,
      unit: product.unit,
      price: product.price,
      totalAmount: requestedQuantity * product.price,
      deliveryAddress: deliveryAddress.trim(),
    });

    // Reduce available stock
    product.quantity -= requestedQuantity;
    await product.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get orders placed by the logged-in customer - CUSTOMER ONLY
export const getMyOrders = async (req, res) => {
  try {
    if (req.user?.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Only customers can view their orders.",
      });
    }

    const orders = await Order.find({
      customer: req.user.id,
    })
      .populate("product", "name category image")
      .populate("farmer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get orders received by the logged-in farmer - FARMER ONLY
export const getFarmerOrders = async (req, res) => {
  try {
    if (req.user?.role !== "farmer") {
      return res.status(403).json({
        success: false,
        message: "Only farmers can view received orders.",
      });
    }

    const orders = await Order.find({
      farmer: req.user.id,
    })
      .populate("product", "name category image")
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update order status - FARMER ONLY
export const updateOrderStatus = async (req, res) => {
  try {
    if (req.user?.role !== "farmer") {
      return res.status(403).json({
        success: false,
        message: "Only farmers can update order status.",
      });
    }

    const { status } = req.body;

    const allowedStatuses = [
      "Accepted",
      "Rejected",
      "Processing",
      "Shipped",
      "Delivered",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      farmer: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.status = status;
    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
