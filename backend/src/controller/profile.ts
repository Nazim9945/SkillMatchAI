import { Request } from "express";
import TryCatch from "../middleware/TryCatch.js";
import { prisma } from "../lib/prisma.js";

export const profile = TryCatch(async (req: Request, res) => {
  // @ts-ignore
  const userId = req.userId;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  res.json({ user });
});
