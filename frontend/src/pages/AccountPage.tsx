import { Button } from "@/components/ui/button";
import useContextData from "@/context/store"
import { motion } from "motion/react";
import { FaSignOutAlt } from "react-icons/fa";
import { HiLightningBolt } from "react-icons/hi";


const AccountPage = () => {
    const {user,LogoutUser}=useContextData()
   const val=user?.freeRequest || 0
   const widthVal=` ${(val / 3) * 100}%`
    const handleLogout=async()=>{
       LogoutUser()
    }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative">
      <div className="absolute h-80 w-full bg-sky-200 inset-0  blur-[130px]"></div>
      <motion.div 
      initial={{opacity:0,y:100,scale:0}}
      animate={{opacity:1,y:0,scale:1}}
      transition={{
        delay:0.3,
        duration:1
      }}
      className="w-150 border flex flex-col items-center justify-between p-4 gap-2  z-100 rounded-md shadow-[-20px_-14px_30px_30px_rgba(200,200,200,0.12)]">
        <div className="w-full px-6 py-4 rounded-lg flex justify-between">
          <div className="flex flex-col gap-2">
            <div className="text-2xl font-extrabold">{user?.name}</div>
            <div className="capitalize text-sm text-gray-900/60">
              {user?.email}
            </div>
          </div>
          <Button
            onClick={handleLogout}
            className="px-4 py-2 group outline-none bg-red-700"
          >
            <FaSignOutAlt className="mr-1 group-hover:translate-x-px transition-all" />{" "}
            Sign out
          </Button>
        </div>
        <div className="w-full px-6 py-4 rounded-lg flex items-center justify-between">
          <div className="flex gap-2 ">
            <HiLightningBolt className="aspect-square   text-4xl text-black" />
            <div className="flex flex-col gap-2 justify-start">
              <p className="text-xl font-bold">Free Plan</p>
              <p className="capitalize text-sm text-gray-900/60">
                {val} of 3 free request are remaining
              </p>
            </div>
          </div>
          <div
            onClick={() => console.log("upgrade to pro")}
            className="bg-blue-600 py-2 px-4 rounded-md active:scale-90 cursor-pointer"
          >
            Upgrade
          </div>
        </div>
        <div className="w-full px-6 py-4 rounded-lg">
          <div className="flex justify-between">
            <p>Free Request Used</p>
            <p>{val}/3</p>
          </div>
          <div className="w-full relative border h-1 bg-gray-500/20 rounded-full">
            <div
              style={{
                width: widthVal,
              }}
              className={`absolute inset-0 bg-blue-900 rounded-full`}
            ></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default AccountPage