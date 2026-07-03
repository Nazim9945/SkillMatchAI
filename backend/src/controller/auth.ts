import axios from "axios";
import TryCatch from "../middleware/TryCatch.js";
import { oauth2client } from "../config/googleConfig.js";
import { prisma } from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import "dotenv/config";
export const auth = TryCatch(async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({
      message: "Authorization code is required",
    });
  }

  const googleRes = await oauth2client.getToken(code);

  oauth2client.setCredentials(googleRes.tokens);

  const userRes = await axios.get(
    `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`,
  );

  console.log(userRes.data);
  const { email, name, picture } = userRes.data;

  const isExist = await prisma.user.findFirst({
    where: {
      email: email,
    },
  });
  if (isExist) {
    const payload = {
      userId: isExist?.id,
    };
    const token = jwt.sign(payload, process.env.SECRET_KEY!, {
      expiresIn: "15d",
    });
    const isProduction = process.env.NODE_ENV === "production";
    return res
      .cookie("token", token, {
        maxAge: 15 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
      })
      .status(201)
      .json({
        sucess: "true",
        message: "User has signed in",
        token,
        user: isExist,
      });
  }

  const newuser = await prisma.user.create({
    data: {
      name: name,
      email: email,
      image: picture,
    },
  });
  const payload = {
    userId: newuser.id,
  };

  const token = jwt.sign(payload, process.env.SECRET_KEY!, {
    expiresIn: "15d",
  });
  const isProduction = process.env.NODE_ENV === "production";
  return res
    .cookie("token", token, {
      maxAge: 15 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
    })
    .status(201)
    .json({
      sucess: "true",
      message: "User has registered",
      token,
      user: newuser,
    });
});
