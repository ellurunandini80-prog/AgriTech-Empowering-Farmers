import Land from "../models/Land.js";

// Add a new land listing
export const addLand = async (req, res) => {
  try {
    const {
      title,
      location,
      acres,
      soil,
      water,
      price,
      description,
      image,
    } = req.body;

    if (
      !title ||
      !location ||
      !acres ||
      !soil ||
      !water ||
      price === undefined ||
      price === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required land details.",
      });
    }

    const land = await Land.create({
      title,
      location,
      acres: Number(acres),
      soil,
      water,
      price: Number(price),
      description: description || "",
      image: image || "",
      landowner: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Land listed successfully.",
      data: land,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all available land
export const getAllLand = async (req, res) => {
  try {
    const lands = await Land.find({ status: "Available" })
      .populate("landowner", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: lands.length,
      data: lands,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get land belonging to logged-in owner
export const getMyLand = async (req, res) => {
  try {
    const lands = await Land.find({
      landowner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: lands.length,
      data: lands,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
