import express, { Router } from "express";
import { auth } from "../controller/auth";
import { profile } from "../controller/profile";
import { authMiddleWare } from "../middleware/authMiddleware";
const router: Router = express.Router();

router.post("/login", auth);
router.get("/me", authMiddleWare, profile);
router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  return res.json({ message: "Logged out" });
});

export default router;
