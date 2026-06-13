import { dataResumeImprove } from "@/helper/constantData";
import ToastCustom from "@/helper/ToastCustom";
import type { ResumeData } from "@/helper/types";
import { generateResumePDF, toBase64 } from "@/helper/utils";
import axios from "axios";
import { Download, FileText, Loader2, UploadIcon, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, type ChangeEvent } from "react";


const ResumeBuilder = () => {
   const [mode, setMode] = useState<"manual" | "improve">("manual");
   const [file, setFile] = useState<File | null>(null);
   const [result, setResult] = useState<ResumeData | null>(dataResumeImprove);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   const fileRef = useRef<HTMLInputElement>(null);

    // const [basics, setBasics] = useState({
    //   name: "",
    //   email: "",
    //   phone: "",
    //   location: "",
    //   linkedin: "",
    // });

    // const [summary, setSummary] = useState("");
    // const [experience, setExp] = useState<Experience[]>([blankExp()]);
    // const [education, setEdu] = useState<Education[]>([blankEdu()]);
    // const [techSkills, setTech] = useState("");
    // const [softSkills, setSoft] = useState("");
    // const [projects, setProjects] = useState<Project[]>([blankProj()]);
    // const [certs, setCerts] = useState("");


     const handleFileChange=async(e:ChangeEvent<HTMLInputElement,HTMLInputElement>)=>{
        const file = e.target.files?.[0];
    
        if (!file || file.type !== "application/pdf") {
          setError("Please upload a pdf file.");
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
        <ToastCustom text="Pdf must be less than 5 MB" />;
          return setError("File size should be less than 5MB.");
        }
        setFile(file);
       
        
      }
      const handlerManualBuild=async()=>{
        console.log("manual build called")
      }
      const handlerResumeImprove=async(file:File | null)=>{
           if (!file) {
             <ToastCustom text="Please upload your resume to continue..." />;
             return;
           }
            setLoading(true);
            try {
              const pdf = await toBase64(file);
              const res = await axios.post(
                "http://localhost:3000/api/ai/build",
                {
                  pdf,
                  mode,
                },
                { withCredentials: true },
              );

              console.log("data: ", res.data);
              setLoading(false);
              setResult(res.data.data);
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
      }
  
  return (
    <>
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>

      <div className="flex flex-col items-center w-230 min-h-screen mx-auto  mt-25 relative">
        <motion.div
          className={`w-[70%] rounded-full  bg-white/50 flex items-center justify-between p-px mx-auto mb-5`}
        >
          <button
            onClick={() => setMode("manual")}
            className={`w-[50%] capitalize py-2 px-4 text-gray-700/40 text-center cursor-pointer rounded-full ${mode === "manual" && "bg-blue-500"}`}
          >
            Build From Scratch
          </button>
          <button
            onClick={() => setMode("improve")}
            className={`flex-1 capitalize py-2 px-4 text-gray-700/40 text-center  rounded-full cursor-pointer ${mode === "improve" && "bg-blue-500"}`}
          >
            Improve Resume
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
        {mode === "improve" && (
          <>
            <input
              type="file"
              ref={fileRef}
              className="hidden"
              onChange={handleFileChange}
            />
            <button
              disabled={loading}
              // onDrop={onDrop}
              // onDragOver={(e) => e.preventDefault()}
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
        {!result && !loading && (
          <button
            disabled={loading}
            onClick={
              mode === "manual"
                ? handlerManualBuild
                : () => handlerResumeImprove(file)
            }
            className="w-[70%] mx-ato py-2 px-4 text-center bg-blue-500 mt-5 rounded-md shadow active:scale-95 cursor-pointer"
          >
            Build Your Resume ✨
          </button>
        )}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={36} className="text-gray-600/40 animate-spin" />
            <p className="text-sm text-gray-600/40 ">Building..</p>
          </div>
        )}

        {result && !loading && (
          <div className="flex flex-col gap-4 bg-white/80 border border-gray-300 shadow-xl p-3 mt-5 mb-5">
            <div className="p-8 flex flex-col gap-5 font-mono text-sm">
              <div className="border-b border-white/8 pb-5">
                <h2 className="text-2xl font-bold">{result.name}</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs">
                  {[
                    result.email,
                    result.phone,
                    result.location,
                    result.linkedin,
                  ]
                    .filter(Boolean)
                    .map((v, i) => (
                      <span key={i}>{v}</span>
                    ))}
                </div>
              </div>
              {result.summary && (
                <div>
                  <p className="text-xs uppercase\ tracking-widest mb-2">
                    Summary
                  </p>
                  <p className="text-sm leading-relaxed">
                    {result.summary}
                  </p>
                </div>
              )}
              {result.experience?.length > 0 && (
                <div>
                  <p className="text-xs  uppercase\ tracking-widest mb-3">
                    Experience
                  </p>
                  {result.experience.map((e, i) => (
                    <div className="mb-4" key={i}>
                      <div className="flex justify-between flex-wrap gap-1">
                        <span className="font-semibold">
                          {e.title} • {e.company}
                        </span>
                        <span className="text-xs">
                          {e.startDate} • {e.endDate}
                        </span>
                      </div>
                      <ul className="mt-1.5 flex flex-col gap-1 pl-3">
                        {e.bullets.filter(Boolean).map((b, j) => (
                          <li
                            key={j}
                            className="text-xs before:content-[-] before:mr-2"
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {result.education?.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-widest mb-3">
                    Education
                  </p>
                  {result.education.map((e, i) => (
                    <div
                      key={i}
                      className="flex justify-between flex-wrap gap-1 mb-2"
                    >
                      <span className="font-medium">
                        {e.degree} • {e.school}
                      </span>
                      <span className="text-xs">
                        {e.year} {e.gpa ? ` • GPA ${e.gpa}` : ""}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {(result.skills?.technical?.length > 0 ||
                result.skills?.soft?.length > 0) && (
                <div>
                  <p className="text-xs uppercase tracking-widest mb-3">
                    Skills
                  </p>
                  {result.skills.technical?.length > 0 && (
                    <p className=" text-xs mb-1">
                      <span className="font-semibold">
                        Technical:{" "}
                      </span>
                      {result.skills.technical.join(", ")}
                    </p>
                  )}
                  {result.skills.soft?.length > 0 && (
                    <p className=" text-xs mb-1">
                      <span className=" font-semibold">
                        Soft:{" "}
                      </span>
                      {result.skills.soft.join(", ")}
                    </p>
                  )}
                </div>
              )}

              {result.projects?.length > 0 && (
                <div>
                  <p className="text-xs  uppercase tracking-widest mb-3">
                    Projects
                  </p>
                  {result.projects.map((p, i) => (
                    <div key={i} className="mb-3">
                      <p className=" font-semibold">
                        {p.name}
                        {p.link ? (
                          <span className=" ml-2 text-xs font-normal">
                            {p.link}
                          </span>
                        ) : (
                          ""
                        )}
                      </p>
                      <p className=" text-xs mt-1">
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {result.certifications?.length > 0 && (
                <div>
                  <p className="text-xs  uppercase tracking-widest mb-3">
                    Certifications
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.certifications.map((c, i) => (
                      <span key={i} className="">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => generateResumePDF(result)}
              className="py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 bg-blue-500 text-white"
            >
              <Download size={16} /> Download PDF
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default ResumeBuilder