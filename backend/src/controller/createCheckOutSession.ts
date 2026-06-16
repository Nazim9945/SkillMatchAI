import { Response } from "express";
import { IUserReq } from "../middleware/authMiddleware";
import TryCatch from "../middleware/TryCatch";
import { prisma } from "../lib/prisma";
import stripe from "../config/stripe";


const createCheckOutSession=TryCatch(async(req:IUserReq,res:Response)=>{
        const id=req.userId
        if(!id){
            return res.status(403).json({
                success:false,
                message:"Not Authorized"
            })
        }
        const{plan}=req.body
        if(!plan){
            return res.status(404).json({
                success:false,
                message:"plan is required"
            })
        }
        const isExist=await prisma.user.findFirst({
            where:{
                id:parseInt(id)
            }
        })
        if(!isExist){
            return res.status(400).json({
                success:false,
                message:"user does not exist"

            })
        }
        const subscription = isExist.subscription;
        if (subscription) {
            const now = Date.now();
            if (new Date(subscription) > new Date(Date.now())) {
                return res.status(400).json({
                    success: false,
                    message: "User already has an active subscription"
                });
            }
        }
       
       
        const session = await stripe.checkout.sessions.create({
          mode: "subscription",

          customer_email: isExist.email,

          line_items: [
            {
              price:
                plan === "month"
                  ? process.env.STRIPE_MONTHLY_PRICE_ID!
                  : process.env.STRIPE_SIX_MONTH_PRICE_ID!,
              quantity: 1,
            },
          ],
          metadata:{
                userId:id,
                plan:plan
          },

          success_url: "http://localhost:5173/payment-success",

          cancel_url: "http://localhost:5173/pricing",
        });

    return res.status(201).json({
      url: session.url,
    });

  }      
)

export default createCheckOutSession;