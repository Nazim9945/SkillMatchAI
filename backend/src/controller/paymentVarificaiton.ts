import { NextFunction, Response } from "express";
import { IUserReq } from "../middleware/authMiddleware";
import TryCatch from "../middleware/TryCatch";
import stripe from "../config/stripe";
import { prisma } from "../lib/prisma";
import 'dotenv/config'

export const paymentVarification=TryCatch(async(req:IUserReq,res:Response,next:NextFunction)=>{
        const sig = req.headers["stripe-signature"];
        if(!sig) {
            return res.status(404).json({
                success:false,
                message:"sig not found"
            })
        }

        let event;

       
         try {
             event =  stripe.webhooks.constructEvent(
               req.body,
               sig,
               process.env.STRIPE_WEBHOOK_SEC!,
             );
              if (event.type === "checkout.session.completed") {
                const session = await stripe.checkout.sessions.retrieve(
                  event.data.object.id,
                  { expand: ["line_items"] },
                );
                console.log("session is ", session);
                const id = session.metadata?.userId;
                if (!id) {
                  console.log("no userId recieved");
                  return res.status(404).json({
                    message: "failed recieving userid",
                  });
                }

                const plan = session.metadata?.plan;

                let expiryDate = new Date();

                if (plan === "month") {
                  expiryDate.setMonth(expiryDate.getMonth() + 1);
                } else {
                  expiryDate.setMonth(expiryDate.getMonth() + 6);
                }

                const userUpdate = await prisma.user.update({
                  where: {
                    id: parseInt(id),
                  },
                  data: {
                    subscription: expiryDate,
                  },
                });
                return res.status(201).json({
                  success: true,
                  user: userUpdate,
                });
              }
              if(event.type==='customer.subscription.deleted'){
                const session=event.data.object.id
                console.log("session deleted one ",session)
              }
         } catch (error) {
            console.log(error)
            return res.status(404).json({
                success:false,
                message:"failed at event"
            })
         }
        
         return res.status(404).json({
            success:false,
            message:"failed at verification"
         })

})