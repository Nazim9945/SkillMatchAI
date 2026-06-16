import { NextFunction, Request, Response } from "express";
import TryCatch from "../middleware/TryCatch.js";
import { IUserReq } from "../middleware/authMiddleware";
import { prisma } from "../lib/prisma";
import { ai } from "../config/googleConfig";
import { ResumeAnalyserPrompt, ResumeRoast } from "../config/prompt";

export interface User{
 
  id: number;
  email: string;
  name: string | null;
  image: string | null;
  subscription: Date | null;
  freeRequest: number;
  

}

export const canMakeRequest = (user:User) => {
  if(user.freeRequest<3) return true;
  if(!user.subscription) return false;
  if(new Date(user.subscription) > new Date(Date.now())){
    return true;
  }
  return false;

};
export const hasProAcess=(user:User)=>{
    if(!user.subscription) return false;
  if(new Date(user.subscription) > new Date(Date.now())){
    return true;
  }
  return false;
}

export const ResumeAnalyser=TryCatch(async(req:IUserReq,res:Response,next:NextFunction)=>{
            
            const id=req.userId
            const {pdf,mode}=req.body
            console.log(mode)
            if(!id){
                return res.status(404).json({
                    message:"Id is missing please logged in"
                })
            }
            if(!mode){
                return res.status(404).json({
                    message:"mode is required"
                })
            }
            
            const isExist=await prisma.user.findFirst({
                where:{
                    id:parseInt(id)
                }
            })           

            if (!isExist || !canMakeRequest(isExist)) {
                return res.status(403).json({
                    message: "Upgrade Your plan to continue",
                });
            }
            
            if(!pdf){
                return res.status(404).json({
                    message:"file is required!"
                })
            }
            const textVal=mode==='normal' ? ResumeAnalyserPrompt : ResumeRoast
            const response = await ai.models.generateContent({
              model: "gemini-2.5-flash",
              contents: [
                {
                  role: "user",
                  parts: [
                    { text:textVal },
                    {
                      inlineData: {
                        mimeType: "application/pdf",
                        data: pdf.replace(
                          /^data:application\/pdf;base64,/,
                          "",
                        ),
                      },
                    },
                  ],
                },
              ],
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
                message: "Ai returned invailed Json",
                rawResponse: response.text,
              });
            }

            if (!hasProAcess(isExist)) {
             await prisma.user.update({
                where:{
                    id:parseInt(id)
                },
                data:{
                  freeRequest:{
                    increment:1
                  }
                }
             })

            }

            return res.status(200).json({
              data: jsonResponse,
              user: isExist,
            });

})

