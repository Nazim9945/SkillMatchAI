import express, { Router } from "express";
import { auth } from "../controller/auth.js";
import { profile } from "../controller/profile.js";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import {
  authLimiter,
  globalLimiter,
  profileLimiter,
} from "../middleware/rateLimiters.js";
const router: Router = express.Router();

router.post("/login", authLimiter, auth);
router.get("/me", profileLimiter, authMiddleWare, profile);
router.post("/logout", globalLimiter, (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  return res.json({ message: "Logged out" });
});

export default router;
