import rateLimit from "express-rate-limit";

export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  message: "Too many requests, please try again later.",
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: "Too many login attempts. Try again in 15 minutes.",
});

export const profileLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  message: "Slow down! You are fetching data too fast.",
});
