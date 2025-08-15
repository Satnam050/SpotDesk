// models/Property.js
import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: String,
  description: String,
  address: String,
  amenities: [String],
  approvalRequired: Boolean,
  images: [String],
  location: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: [Number], // [lng, lat]
  },
});

propertySchema.index({ location: "2dsphere" });

export default mongoose.model("Property", propertySchema);
