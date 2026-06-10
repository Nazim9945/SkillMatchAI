import express, { Router } from 'express'
import { authMiddleWare } from '../middleware/authMiddleware'
import {ResumeAnalyser} from '../controller/ResumeAnalyser'
import { ResumeBuilder } from '../controller/ResumeBuilder'
import { JobSearch } from '../controller/JobSearch'
import { InterviewPrep } from '../controller/InterviewPrep'
const router:Router=express.Router()

router.post('/analyse',authMiddleWare,ResumeAnalyser)
router.post('/build',authMiddleWare,ResumeBuilder)
router.post('/jobsearch',authMiddleWare,JobSearch)
router.post('/interviewprep',authMiddleWare,InterviewPrep)

export default router