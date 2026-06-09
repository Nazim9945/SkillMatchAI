import { motion } from "motion/react";
import { FaGoogle } from "react-icons/fa";

const LoginPage = () => {
  return (
    <div
     
      className="min-h-screen flex items-center justify-center"
    >
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>
      <motion.div
       initial={{ opacity: 0, filter: 'blur("4px")',scale:0 }}
      animate={{ opacity: 1, filter: 'blur("0px")',scale:1 }}
      transition={{
        delay: 0.5,
        duration: 1,
      }}
       className="w-100 h-40 z-10 rounded-md shadow-[-20px_-14px_30px_30px_rgba(200,200,200,0.12)] flex flex-col items-center justify-center gap-2 p-5 group border border-gray-500/20">
        <div className="capitalize">Login with google</div>
        <div className="flex items-center justify-evenly gap-2 py-2 px-10 border border-gray-600/20 cursor-pointer rounded-md">
          <FaGoogle />
          <span className="ml-1">Google</span>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
