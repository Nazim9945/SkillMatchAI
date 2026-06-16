import express from "express";
import rateLimit from "express-rate-limit";
import "dotenv/config";

import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import userRoutes from "./route/user.js";
import aiRoutes from "./route/ai.js";
import paymentRoutes from "./route/payment.js";
const app = express();
if (process.env.NODE_ENV === "development") app.use(morgan("dev"));
const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(
  cors({
    credentials: true,
    origin: frontendOrigin,
  }),
);
export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 500,
  message: "Too many requests, please try again later.",
});



export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5, // Only 5 attempts allowed
  message: "Too many login attempts. Try again in 15 minutes.",
});


export const profileLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  message: "Slow down! You are fetching data too fast.",
});



app.use("/api/payment",express.raw({type:'application/json'}),paymentRoutes)
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

const PORT = process.env.PORT;

app.use("/api/user", userRoutes);
app.use("/api/ai",strictLimiter,aiRoutes)
app.get("/", async (req, res) => {
  return res.json({
    message: "You are at '/' page welcome to express worlds!!!",
  });
});

app.listen(PORT, () => {
  console.log(`app is running at PORT ${PORT}`);
});
