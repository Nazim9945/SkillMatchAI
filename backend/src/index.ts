import express from "express";
import "dotenv/config";

import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import userRoutes from "./route/user.js";
import aiRoutes from "./route/ai.js";

import { strictLimiter } from "./middleware/rateLimiters.js";
const app = express();
if (process.env.NODE_ENV === "development") app.use(morgan("dev"));
const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(
  cors({
    credentials: true,
    origin: frontendOrigin,
  }),
);



// app.use("/api/payment",express.raw({type:'application/json'}),paymentRoutes)
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

const PORT = process.env.PORT;

app.use("/api/user", userRoutes);
app.use("/api/ai", strictLimiter, aiRoutes);
app.get("/", async (req, res) => {
  return res.json({
    message: "You are at '/' page welcome to express worlds!!!",
  });
});

app.listen(PORT, () => {
  console.log(`app is running at PORT ${PORT}`);
});
