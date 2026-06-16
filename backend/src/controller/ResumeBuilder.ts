import { NextFunction, Request, Response } from "express";
import TryCatch from "../middleware/TryCatch.js";
import { IUserReq } from "../middleware/authMiddleware";
import { prisma } from "../lib/prisma";
import { ai } from "../config/googleConfig";
import {  ResumeBuilderPrompt } from "../config/prompt";
import { canMakeRequest, hasProAcess } from "./ResumeAnalyser";





export const ResumeBuilder = TryCatch(
  async (req: IUserReq, res: Response, next: NextFunction) => {

        const { mode, formData, pdf } = req.body;
        const id=req.userId
        if(!id){
            return res.status(404).json({
                message:"id is missing"
            })
        }
        if (!mode) return res.status(400).json({ message: "Mode is required" });

        if (mode === "manual" && !formData)
          return res.status(400).json({
            message: "form data is required",
          });

        if (mode === "improve" && !pdf)
          return res.status(400).json({
            message: "PDF is required",
          });

        const isExist = await prisma.user.findFirst({
            where:{
                id:parseInt(id)
            }
        })

        if (!isExist || !canMakeRequest(isExist)) {
          return res.status(403).json({
            message: "Upgrade Your plan to continue",
          });
        }

        const parts: any[] = [{ text: ResumeBuilderPrompt(mode, formData) }];

        if (mode === "improve") {
          parts.push({
            inlineData: {
              mimeType: "application/pdf",
              data: pdf.replace(/^data:application\/pdf;base64,/, ""),
            },
          });
        }

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [{ role: "user", parts }],
        });

        const rawText = response.text?.replace(/```json|```/g, "").trim();

        if (!rawText) {
          return res.status(500).json({
            message: "Ai returned empty response",
          });
        }

        let jsonResponse;
        try {
          jsonResponse = JSON.parse(rawText);
        } catch (error) {
          return res.status(500).json({
            message: "Ai returned invalid Json",
            rawResponse: response.text,
          });
        }

        if (!hasProAcess(isExist)) {
             await prisma.user.update({
               where: {
                 id: parseInt(id),
               },
               data: {
                 freeRequest: {
                   increment: 1,
                 },
               },
             });

        }

       return res.status(200).json({
         data: jsonResponse,
         user:isExist
       });
      },
    
  
);


