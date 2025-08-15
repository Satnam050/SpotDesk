import { Router } from "express";
import User from "../models/users.js";
import bcrypt from "bcrypt";

const loginRouter = Router();

loginRouter.post("/login", async (req, res) => {
  console.log("Inside login route");

  const { email, password } = req.body;
  console.log("Received:", email, password);

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // ✅ If you want to send token later:
    // const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({ status: "ok", userId: user._id });
  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default loginRouter;
