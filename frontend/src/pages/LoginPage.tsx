import useContextData from "@/context/store";
import { motion } from "motion/react";
import { useGoogleLogin } from "@react-oauth/google";

import { FaGoogle } from "react-icons/fa";
import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useNavigate } from "react-router";
const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { setIsAuth, setUser } = useContextData();

  const handleGoogleLogin = async (authResult: any) => {
    try {
      const result = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/login`,
        {
          code: authResult["code"],
        },
        {
          withCredentials: true,
        },
      );
      toast.success(result.data.message);

      setUser(result.data.user);
      setIsAuth(true);

      toast.success(result.data.message, { position: "bottom-right" });
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Failed to Logged in", { position: "bottom-right" });
    } finally {
      setLoading(false);
    }
  };
  const login = useGoogleLogin({
    onSuccess: handleGoogleLogin,
    onError: handleGoogleLogin,
    flow: "auth-code",
  });
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>
      <motion.div
        initial={{ opacity: 0, filter: 'blur("4px")', scale: 0 }}
        animate={{ opacity: 1, filter: 'blur("0px")', scale: 1 }}
        transition={{
          delay: 0.5,
          duration: 1,
        }}
        className="w-100 h-40 z-10 rounded-md shadow-[-20px_-14px_30px_30px_rgba(200,200,200,0.12)] flex flex-col items-center justify-center gap-2 p-5 group border border-gray-500/20"
      >
        <div className="capitalize">Login with google</div>
        <button
          disabled={loading}
          onClick={login}
          className="flex items-center justify-evenly gap-2 py-2 px-10 border border-gray-600/20 cursor-pointer rounded-md active:scale-80 transition-all duration-25"
        >
          <FaGoogle />
          <span className="ml-1">Google</span>
        </button>
      </motion.div>
    </div>
  );
};

export default LoginPage;
