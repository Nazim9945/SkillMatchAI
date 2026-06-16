import useContextData from "@/context/store";
import ToastCustom from "@/helper/ToastCustom";
import type { Question } from "@/helper/types";
import { downloadInterview, toBase64 } from "@/helper/utils";
import axios from "axios";
import { ChevronDown, ChevronUp, Download, FileText, Lightbulb, Loader2, Plus, UploadIcon, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, type ChangeEvent } from "react";


function QCard({ q }: { q: Question }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden bg-cyan-900/70 rounded-md">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-4 px-5 text-left hover:bg-white/2 transition-colors"
      >
        <div className="flex gap-3 items-start">
          <span className="text-xs font-bold text-gray-900/40 mt-0.5">
            Q{q.id}
          </span>
          <div>
            <p className="text-sm text-gray-100/80  leading-relaxed">
              {q.question}
            </p>
            <span className="text-[10px] text-gray-300/80 uppercase tracking-widest mt-1 block">
              {q.category}
            </span>
          </div>
        </div>
        {open ? (
          <ChevronUp size={14} className="text-white/30 shrink-0 mt-1" />
        ) : (
          <ChevronDown size={14} className="text-white/30 shrink-0 mt-1" />
        )}
        {open && (
          <div className="px-5 pb-4 flex items-start gap-2 border-t border-white/6 pt-3">
            <Lightbulb size={13} className="text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-white/45 leading-relaxed">{q.hint}</p>
          </div>
        )}
      </button>
    </div>
  );
}



const InterviewPrep = () => {
  const {setUser}=useContextData()
  const[round,setRound]=useState<"Tech"| "Hr">("Hr")
  const[mode,setMode]=useState<"manual" | "resume">("manual")
   const fileRef=useRef<HTMLInputElement | null>(null)
    const[error,setError]=useState("")
    const[result,setResult]=useState<any>()
    const [loading,setLoading]=useState(false)
    const[file,setFile]=useState<File | null>(null)
    const [skill, setSkill] = useState<string>("");
    const [skills, setSkills] = useState<string[]>([]);
    const[experience,setExperience]=useState("")
     const handlerManualPrep=async()=>{
        
        if(skills.length<0 || !experience.trim()){
         <ToastCustom text="Skills and Experience Required!!"/>
          return;
        }
         setLoading(true);
         try {
          
           const res = await axios.post(
             `${import.meta.env.VITE_BACKEND_URL}/api/ai/interviewprep`,
             {
               mode,
               skills,
               experience: experience.trim(),
               round,
             },
             { withCredentials: true },
           );
    
           console.log("data: ", res.data);
           setLoading(false);
           setResult(res.data.data);
           setUser(res.data.user);
           <ToastCustom text="Successfully Recieved Result 🎉"/>
           
         } catch (error: any) {
           console.log(error);
           setError(
             error?.response?.data?.message ||
               "Job Search Failed. Please try again",
           );
           setLoading(false);
           <ToastCustom text="Failed 🥲" />;
         }
    
      }
       const handlerResumePrep = async (file: File | null) => {
         if (!file) {
           <ToastCustom text="Please upload your resume to continue..." />;
           return;
         }
         setLoading(true);
         try {
           const pdf = await toBase64(file);
           const res = await axios.post(
             `${import.meta.env.VITE_BACKEND_URL}/api/ai/interviewprep`,
             {
               pdf,
               mode,
               round,
             },
             { withCredentials: true },
           );

           console.log("data: ", res.data);
           setLoading(false);
           setResult(res.data.data);
           setUser(res.data.user)
           setFile(null);
         } catch (error: any) {
           console.log(error);
           setError(
             error?.response?.data?.message ||
               "Job Search Failed. Please try again",
           );
           setLoading(false);
           setFile(null);
         }
       };
        const handleFileChange = async (
          e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
        ) => {
          const file = e.target.files?.[0];

          if (!file || file.type !== "application/pdf") {
            setError("Please upload a pdf file.");
            return;
          }
          if (file.size > 5 * 1024 * 1024) {
           <ToastCustom text="Pdf must be less than 5 MB" />
            return setError("File size should be less than 5MB.");
          }
          setFile(file);
        };
  return (
    <div>
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>
      <div className="flex flex-col items-center w-230 min-h-screen mx-auto  mt-25 relative">
        <motion.div
          className={`w-[70%] rounded-full  bg-white/50 flex items-center justify-between p-px mx-auto mb-5`}
        >
          <button
            onClick={() => setMode("manual")}
            className={`w-[50%] capitalize py-2 px-4 text-gray-700/40 text-center cursor-pointer rounded-full ${mode === "manual" && "bg-blue-500"}`}
          >
            Enter skill manually
          </button>
          <button
            onClick={() => setMode("resume")}
            className={`flex-1 capitalize py-2 px-4 text-gray-700/40 text-center  rounded-full cursor-pointer ${mode === "resume" && "bg-blue-500"}`}
          >
            upload resume
          </button>
        </motion.div>
        <motion.div
          className={`w-[70%] rounded-full  bg-white/50 flex items-center justify-between p-px mx-auto mb-5`}
        >
          <button
            onClick={() => setRound("Hr")}
            className={`w-[50%] capitalize py-2 px-4 text-gray-700/40 text-center cursor-pointer rounded-full ${round === "Hr" && "bg-blue-500"}`}
          >
            HR ROUND
          </button>
          <button
            onClick={() => setRound("Tech")}
            className={`flex-1 capitalize py-2 px-4 text-gray-700/40 text-center  rounded-full cursor-pointer ${round === "Tech" && "bg-blue-500"}`}
          >
            Techical ROUND
          </button>
        </motion.div>
        {error && (
          <div className="relative bg-red-800/30 text-gray-900/60 rounded-md text-sm w-[70%] mx-auto shadow-xl shadow-amber-900/40 p-3 mb-4">
            {error}
            <div
              className="absolute -right-2  w-2 h-2 rounded-full p-3 -top-2 bg-black/70 hover:bg-black cursor-pointer active:scale-90"
              onClick={() => {
                setError("");
              }}
            >
              <X
                size={"20px"}
                className="text-white  absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] inset-0"
              />
            </div>
          </div>
        )}
        {mode === "resume" && (
          <>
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
              {!file ? (
                <UploadIcon
                  size={"90px"}
                  className="text-black group-hover:-translate-y-1 transition-transform duration-75 border px-6 rounded-md"
                />
              ) : (
                <FileText
                  size={"90px"}
                  className="text-black group-hover:-translate-y-1 transition-transform duration-75 border px-6 rounded-md"
                />
              )}
              <div className="text-center">
                <p className="font-bold text-xl capitalize">
                  {!file ? "Drop Your resume here" : file.name}
                </p>
                <p className="text-sm text-gray-600/40">PDF only 💠 max 5MB</p>
              </div>
            </button>
          </>
        )}
        {mode === "manual" && (
          <div className="w-[70%] bg-cyan-200  flex flex-col gap-3 p-3 rounded-md shadow mx-auto">
            <div className="w-full flex flex-col gap-2">
              <p className="uppercase text-gray-400">Yours Skills</p>
              <div className="flex gap-2">
                <input
                  className="flex w-[90%] rounded-md py-2 px-3 bg-white/80 text-gray-400"
                  type="text"
                  value={skill}
                  placeholder="eg.React, Python, Docker..."
                  onChange={(e) => setSkill(e.target.value)}
                  onKeyDown={(e) => {
                    console.log(e.target);
                    if (e.key === "Enter" && skill) {
                      setSkills((prev) => [...prev, skill]);
                      setSkill("");
                    }
                    return;
                  }}
                />
                <button
                  onClick={() => {
                    if (skill) {
                      setSkills((prev) => [...prev, skill]);
                    }
                    setSkill("");
                    return;
                  }}
                  className="rounded-md bg-blue-400 border py-2 px-3 active:scale-95 flex items-center justify-center"
                >
                  <Plus className="mr-px" /> Add
                </button>
              </div>
              {skills.length > 0 && (
                <div className="mt-1 flex gap-2 flex-wrap">
                  {skills.map((s) => {
                    return (
                      <div
                        key={s}
                        className="py-2 px-3 rounded-md flex items-center justify-center gap-2 bg-blue-300"
                      >
                        <text className="capitalize">{s}</text>

                        <X
                          className="cursor-pointer"
                          size={"15px"}
                          onClick={() => {
                            setSkills((prev) => {
                              prev = prev.filter((p) => p !== s);
                              return prev;
                            });
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <p className="uppercase text-gray-400">Experience & Background</p>
            <textarea
              rows={4}
              onChange={(e) => setExperience(e.target.value)}
              className="bg-white/70 p-2 rounded-md"
            ></textarea>
          </div>
        )}
        {!result && !loading && (
          <button
            disabled={loading}
            onClick={
              mode === "manual"
                ? handlerManualPrep
                : () => handlerResumePrep(file)
            }
            className="w-[70%] mx-ato py-2 px-4 text-center bg-blue-500 mt-5 rounded-md shadow active:scale-95 cursor-pointer"
          >
            Get Interview Questions ✨
          </button>
        )}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={36} className="text-gray-600/40 animate-spin" />
            <p className="text-sm text-gray-600/40 ">
              Searching for Jobs please wait for a while...
            </p>
          </div>
        )}
        {result && !loading && (
          <div className="flex flex-col gap-4 mt-5 mb-5">
            <div className="p-5 flex items-center justify-between flex-wrap gap-3 border bg-amber-50 rounded-md">
              <div>
                <p className="font-semibold">{result.role}</p>
                <p className=" text-sm mt-0.5">
                  {result.round === "Hr" ? "HR Round" : "Technical Round"} •{" "}
                  {result.questions.length} questions
                </p>
              </div>
              <button
                onClick={() => downloadInterview(result)}
                className="gap-1 cursor-pointer py-2 px-3 transition-colors border flex items-center justify-center rounded-md active:scale-90"
              >
                <Download size={11} /> Download PDF
              </button>
            </div>

            {result.questions.map((q:any) => (
              <QCard key={q.id} q={q} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default InterviewPrep