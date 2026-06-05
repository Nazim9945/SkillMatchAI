import express from 'express'


import 'dotenv/config'
import { prisma } from './lib/prisma'

const app=express()

const PORT=process.env.PORT


app.use(express.json())


app.get('/',async(req,res)=>{
   const newuser= await prisma.user.create({
        data:{
            email:"rat@gmail.com",
            name:"kurama",


        }
    })
    return res.json({
        message:"You are at '/' page welcome to express worlds!!!",
        newuser
    })
})



app.listen(PORT,()=>{
    console.log(`app is running at PORT ${PORT}`)
})

