import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      unique: true, // ensures no duplicate emails
      required: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true, // no need for unique here
    },
    accountType: {
      type: String,
      enum: ["user", "owner"], // restricts to these values
      required: true,
    },
    businessName: {
      type: String,
    },
    phone: {
      type: String,

      length: 10,
    },
    businessAddress: {
      type: String, // restricts to these values
    },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

export default mongoose.model("User", userSchema);
