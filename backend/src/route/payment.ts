import express, { Router } from 'express'
import { authMiddleWare } from '../middleware/authMiddleware';
import createCheckOutSession from '../controller/createCheckOutSession';
import { paymentVarification } from '../controller/paymentVarificaiton';


const router:Router=express.Router()




router.post("/checkoutSession", authMiddleWare, createCheckOutSession);
router.post("/paymentVerify", paymentVarification);

export default router
