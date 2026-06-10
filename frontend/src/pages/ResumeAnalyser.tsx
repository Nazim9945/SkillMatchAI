import axios from "axios";
import { UploadIcon } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const ResumeAnalyser = () => {
  const fileRef=useRef<HTMLInputElement | null>(null)
   const [pdfPreview, setPdfPreview] = useState("");
  const[loading ,setLoading]=useState(false)
  const handleFileChange = async (event: any) => {
    const file = event.target.files[0];
    console.log(file);
    if(file?.size > 5 * 1000 * 1000) {
      toast.error("Pdf must be less than 5 MB",{position:"bottom-right"})
      return;
    }
    const formData = new FormData();
    formData.append("pdf", file);
    if (file && file.type === "application/pdf") {
      setLoading(true);
      try {
        const res = await axios.post("http://localhost:3000/api/ai/analyse", {         
           formData,
        },{withCredentials:true});
        
        console.log("data: ", res.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
      const fileUrl = URL.createObjectURL(file);
      setPdfPreview(fileUrl);
    } else {
      toast.error("Please select a valid PDF file.",{position:"bottom-right"});
    }
    console.log("Selected file:", file);
  };
  return (
    <>
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>
      <div className="flex flex-col items-center w-230 min-h-screen mx-auto z-100 mt-25 relative">
        <input
          type="file"
          ref={fileRef}
          className="hidden"
          onChange={handleFileChange}
        />
        <button
        disabled={loading}
          onClick={() => {
            if (fileRef.current) {
              fileRef.current.click();
            }
          }}
          className="w-[70%] cursor-pointer h-50 mx-auto  rounded-md  group border-3 border-b-cyan-600 flex flex-col items-center justify-center gap-2 p-4"
        >
          <UploadIcon
            size={"90px"}
            className="text-black group-hover:-translate-y-1 transition-transform duration-75 border px-6 rounded-md"
          />
          <div className="text-center">
            <p className="font-bold text-xl capitalize">
              Drop Your resume here
            </p>
            <p className="text-sm text-gray-600/40">PDF only 💠 max 5MB</p>
          </div>
        </button>
        {loading && <div className="mt-10 text-center">
                <span className="animate-spin"></span>
                Loading....
          </div>}
      </div>
    </>
  );
}

export default ResumeAnalyser