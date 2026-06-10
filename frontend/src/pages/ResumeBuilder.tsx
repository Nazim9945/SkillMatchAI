import { UploadIcon } from "lucide-react";

const ResumeBuilder = () => {
  return (
    <>
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>

      <div className="flex flex-col items-center w-230  border-2 min-h-screen mx-auto z-100  relative">
                <div className="w-[70%] cursor-pointer h-50 mx-auto  rounded-md mt-23 group border-3 border-b-cyan-600 flex flex-col items-center justify-center gap-4 p-4">
                   <UploadIcon size={"90px"} className="text-black group-hover:-translate-y-1 transition-transform duration-75 border px-6 rounded-md"/>
                   <div  className="text-center">
                    <p className="font-bold text-xl capitalize">
                    Drop Your resume here
                    </p>
                    <p className="text-sm text-gray-600/40">
                        PDF only 💠 max 5MB
                    </p>
                   </div>
                </div>
      </div>
    
    </>
  );
}

export default ResumeBuilder