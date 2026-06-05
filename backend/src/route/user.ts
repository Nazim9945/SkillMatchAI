import express, { Router } from 'express'
import {auth} from '../controller/auth'
import { profile } from '../controller/profile';
import { authMiddleWare } from '../middleware/authMiddleware';
const router:Router = express.Router()

router.get('/login',auth);
router.get('/me',authMiddleWare,profile)

export default router
