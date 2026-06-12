import express, { Router } from 'express'
import { authMiddleWare } from '../middleware/authMiddleware.js'
import {ResumeAnalyser} from '../controller/ResumeAnalyser.js'
import { ResumeBuilder } from '../controller/ResumeBuilder.js'
import { JobSearch } from '../controller/JobSearch.js'
import { InterviewPrep } from '../controller/InterviewPrep.js'
const router:Router=express.Router()

router.post('/analyse',authMiddleWare,ResumeAnalyser)
router.post('/build',authMiddleWare,ResumeBuilder)
router.post('/jobsearch',authMiddleWare,JobSearch)
router.post('/interviewprep',authMiddleWare,InterviewPrep)

export default router