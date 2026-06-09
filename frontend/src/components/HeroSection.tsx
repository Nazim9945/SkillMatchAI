import { HiOutlineLightningBolt } from "react-icons/hi";
import { Button } from "./ui/button";
import {  ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center justify-center w-200 mx-auto mt-35 z-10">
      <motion.div
        initial={{ opacity: 0, y: -100, filter: 'blur("4px")' }}
        animate={{ opacity: 1, y: 0, filter: 'blur("0px")' }}
        transition={{
          delay: 0.2,
          duration: 1,
        }}
        className="flex items-center justify-center rounded-lg  w-60 text-xs  gap-2 border-gray-600 border py-1 px-2 mb-10"
      >
        <div>
          <HiOutlineLightningBolt />
        </div>
        <div>AI-Powered Career Platform</div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 100, filter: 'blur("10px")' }}
        animate={{ opacity: 1, y: 0, filter: 'blur("0px")' }}
        transition={{
          delay: 0.5,
          duration: 1,
        }}
        className="capitalize text-5xl text-black text-center"
      >
        Lands Yout Dream Job with faster Ai
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 100, filter: 'blur("4px")' }}
        animate={{ opacity: 1, y: 0, filter: 'blur("0px")' }}
        transition={{
          delay: 0.9,
          duration: 1,
        }}
        className="text-lg md:text-xl max-w-xl leading-relaxed mt-8 text-center"
      >
        Analyse your resume, get an ATS score, discover the right jobs, build a
        stunning resume, and ace every interview - all in one place.
      </motion.div>
      <div className="w-150 p-3 mt-10 ">
        <div className="flex justify-center items-center gap-1">
          <Button
            className="cursor-pointer group active:scale-95 text-center py-2 px-3"
            variant={"default"}
          >
            Start for free
            <span className="ml-2 group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </Button>
          <Button className="cursor-pointer" variant={"secondary"}>
            See how it works <span></span>
          </Button>
        </div>
        <div className="text-gray-400 text-xs capitalize  text-center mt-5 mb-10">
          first 3 analyses are free to use 💠 No payment required
        </div>
        <div className="w-120 mx-auto rounded-lg py-6 px-4 flex items-center justify-between gap-2 border ">
          <div className="w-[40%]">
            <span className="text-4xl"> 90</span>{" "}
            <span className="uppercase  text-xs">ats score</span>
          </div>
          <div className="h-12 w-1 bg-gray-800 mr-15"></div>

          <div className="flex flex-col gap-2 justify-start w-[40%]">
            <span className="text-xs text-emerald-400 font-medium">
              ✓ Strong keywords detected
            </span>
            <span className="text-xs text-yellow-400 font-medium">
              ⚠️ Missing: qauntified impact
            </span>
            <span className="text-xs  font-medium">💠 3 job matches found</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
