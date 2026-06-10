import { google } from "googleapis";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();
export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

export const oauth2client: any = new google.auth.OAuth2(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  "postmessage",
);
