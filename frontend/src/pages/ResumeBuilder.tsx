import { SwitchDemo } from "@/components/Switch";
import { useState } from "react";


const ResumeBuilder = () => {
  const[isChecked,setIsChecked]=useState(false);
  const mode=isChecked ? "improve" : "manual"
  
  return (
    <>
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>
        <SwitchDemo  isChecked={isChecked} handler={()=>setIsChecked(!isChecked)}/>
      <div className="flex flex-col items-center w-230 min-h-screen mx-auto  mt-25 relative">
      </div>
    </>
  );
}

export default ResumeBuilder