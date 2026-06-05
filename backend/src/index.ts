import express from 'express'


import 'dotenv/config'

import cookieParser from 'cookie-parser'
import cors from 'cors'
import morgan from 'morgan'
import userRoutes from './route/user'
const app=express()
app.use(express.json({ limit: "10mb" }));
app.use(
    cors({
        credentials: true,
        origin: ["http://localhost:5173"],
    }),
);
app.use(cookieParser())
if (process.env.NODE_ENV === "development") app.use(morgan("dev"));



const PORT=process.env.PORT


app.use("/api/user", userRoutes);
app.get('/',async(req,res)=>{
    return res.json({
        message:"You are at '/' page welcome to express worlds!!!"
    })
})



app.listen(PORT,()=>{
    console.log(`app is running at PORT ${PORT}`)
})

