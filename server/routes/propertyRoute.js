import express from "express";
import Property from "../models/property.js";

const propertyRouter = express.Router();

propertyRouter.get("/properties", async (req, res) => {
  try {
    const data = await Property.find();
    res.json(data); // ✅ sends as JSON
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

propertyRouter.post("/properties", async (req, res) => {
  console.log("Incoming body:", req.body);
  try {
    const {
      title,
      description,
      address,
      amenities,
      approvalRequired,
      images,
      lat,
      lng,
    } = req.body;

    // Basic validation
    if (!title || !description || !address) {
      return res
        .status(400)
        .json({ error: "Title, description, and address are required" });
    }

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);

    if (
      isNaN(latitude) ||
      isNaN(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return res.status(400).json({ error: "Invalid latitude or longitude" });
    }

    const property = new Property({
      title,
      description,
      address,
      amenities,
      approvalRequired,
      images,
      location: {
        type: "Point",
        coordinates: [longitude, latitude],
      },
    });

    await property.save();
    res.status(201).json({ message: "Property saved successfully", property });
  } catch (error) {
    console.error("Error saving property:", error);
    res.status(500).json({ error: "Failed to save property" });
  }
});

export default propertyRouter;
