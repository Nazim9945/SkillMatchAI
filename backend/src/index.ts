import express from 'express'


import 'dotenv/config'

const app=express()

const PORT=process.env.PORT


app.use(express.json())


app.get('/',(req,res)=>{
    return res.json({
        message:"You are at '/' page welcome to express worlds!!!"
    })
})



app.listen(PORT,()=>{
    console.log(`app is running at PORT ${PORT}`)
})

