import { useState } from "react";
import { Button } from "./ui/button";

import { motion } from "motion/react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, User } from "lucide-react";
import useContextData from "@/context/store";
const Navbar = () => {
    const navigate=useNavigate()
    const {isAuth}=useContextData()
    const [hoverIdx,setHoverIdx]=useState<number | null>(null)
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: -100, filter: 'blur("4px")' }}
        animate={{ opacity: 1, y: 0, filter: 'blur("0px")' }}
        transition={{
          delay: 1.3,
          duration: 1,
        }}
        className="fixed h-10 w-full flex items-center justify-between py-8 px-3 backdrop-blur-2xl bg-white/10 z-20 rounded-b-md"
      >
        <Link to={"/"} className="font-semibold text-2xl ">
          SkillMatchAI
        </Link>
        <div className="flex items-center justify-center gap-x-7">
          {["ResumeAnalyser", "ResumeBuilder", "Find Job", "InterviewPrep"].map(
            (val, idx) => {
              return (
                <motion.div
                  key={val}
                  className="cursor-pointer relative py-2 px-4"
                  onMouseEnter={() => setHoverIdx(idx)}
                  onMouseLeave={() => setHoverIdx(null)}
                >
                  {val}
                  {hoverIdx == idx && (
                    <motion.div
                      layoutId="hoverIdx"
                      className="absolute inset-0  rounded-full bg-gray-600/20"
                    ></motion.div>
                  )}
                </motion.div>
              );
            },
          )}
        </div>
        <div>
          {!isAuth && (
            <Button
              onClick={() => {
                navigate("/login");
              }}
              variant={"default"}
              className="cursor-pointer group"
            >
              Get Started{" "}
              <span className="ml-1 group-hover:translate-x-1">
                <ArrowRight />
              </span>
            </Button>
          )}
          {isAuth && (
            <Button
              onClick={() => navigate("/account")}
              className="h-5 w-5 rounded-full p-3 cursor-pointer"
            >
              <User />
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
export default Navbar;
