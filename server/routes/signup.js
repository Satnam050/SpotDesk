import express from "express";
import bcrypt from "bcrypt";
import User from "../models/users.js";

const signupRouter = express.Router();

signupRouter.post("/signup", async (req, res) => {
  const body = req.body;
  const saltRounds = 10;

  try {
    // Check if email already exists
    const existingUser = await User.findOne({ email: body.email });
    if (existingUser) {
      return res.status(400).json({ message: "This email already exists" });
    }

    // Generate salt and hash password
    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPassword = await bcrypt.hash(body.password, salt);

    // Save user
    const newUser = new User({
      name: body.name,
      email: body.email,
      password: hashedPassword,
      accountType: body.accountType,
      businessName: body.businessName,
      phone: body.phone,
      businessAddress: body.businessAddress,
    });
    await newUser.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default signupRouter;
