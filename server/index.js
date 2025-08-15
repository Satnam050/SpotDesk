import express from "express";
import cors from "cors";
import propertyRouter from "./routes/propertyRoute.js";
import mongoose from "mongoose";
import signupRouter from "./routes/signup.js";
import loginRouter from "./routes/loginRoute.js";

mongoose.connect("mongodb://127.0.0.1:27017/SpotDesk").then(() => {
  console.log("ConnectedtoMongoDB");
});

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api", propertyRouter);
app.use("/api", signupRouter);
app.use("/api", loginRouter);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(3000, () => {
  console.log("Server started at port 3000");
});
