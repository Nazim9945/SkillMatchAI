import express, { Router } from "express";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import createCheckOutSession from "../controller/createCheckOutSession.js";
import { paymentVarification } from "../controller/paymentVarificaiton.js";

const router: Router = express.Router();

router.post("/checkoutSession", authMiddleWare, createCheckOutSession);
router.post("/paymentVerify", paymentVarification);

export default router;
