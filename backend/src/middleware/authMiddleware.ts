import { Response,NextFunction,Request } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken'

export interface IUserReq extends Request{
        userId?:string
}
export const authMiddleWare=async(req:IUserReq,res:Response,next:NextFunction)=>{
    try {

        
        console.log(req.cookies.token)
       const token =req.cookies.token ||  req.headers.token;
       

       if (!token) {
         return res.status(401).json({ message: "No token provided" });
       }
       
       const decode=jwt.verify(token,process.env.SECRET_KEY || "SUPERMAN") as JwtPayload

       if(decode && decode.userId){
        return res.status(401).json({
            sucess:false,
            message:"failed while decoding token"
        })
       }
    
       req.userId=decode.userId
       next()


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success:false,
            message:"failed to login/signup"
        })
    }
}