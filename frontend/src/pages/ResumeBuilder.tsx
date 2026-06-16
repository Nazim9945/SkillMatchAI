import useContextData from "@/context/store";
import { dataResumeImprove } from "@/helper/constantData";
import ToastCustom from "@/helper/ToastCustom";
import type { Education, Experience, Project, ResumeData } from "@/helper/types";
import { generateResumePDF, toBase64 } from "@/helper/utils";
import axios from "axios";
import { ChevronDown, ChevronUp, Download, FileText, Loader2, Plus, Trash, UploadIcon, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, type ChangeEvent } from "react";




const blankExp = (): Experience => ({
  title: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  bullets: [""],
});
const blankEdu = (): Education => ({
  degree: "",
  school: "",
  location: "",
  year: "",
  gpa: "",
});

const blankProj = (): Project => ({ name: "", description: "", link: "" });





const Field = ({ label, value, onChange, placeholder, textarea }: any) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs  uppercase tracking-widest">{label}</label>
    {textarea ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="border rounded-md py-2 px-4 bg-neutral-50"
      />
    ) : (
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border rounded-md py-2 px-4 bg-neutral-50"
      />
    )}
  </div>
);



function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className="">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-4 mt-2 mb-2 text-left bg-cyan-500/40 rounded-md uppercase"

      >
        <span className="font-semibold">{title}</span>
        {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {open && (
        <div className="flex flex-col gap-4  border-gray-500/40 border-2 p-4 rounded-md">
          {children}
        </div>
      )}
    </div>
  );
}
const ResumeBuilder = () => {
  const{setUser}=useContextData()
   const [mode, setMode] = useState<"manual" | "improve">("manual");
   const [file, setFile] = useState<File | null>(null);
   const [result, setResult] = useState<ResumeData | null>(dataResumeImprove);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   const fileRef = useRef<HTMLInputElement>(null);

    const [basics, setBasics] = useState({
      name: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
    });

    const [summary, setSummary] = useState("");
    const [experience, setExp] = useState<Experience[]>([blankExp()]);
    const [education, setEdu] = useState<Education[]>([blankEdu()]);
    const [techSkills, setTech] = useState("");
    const [softSkills, setSoft] = useState("");
    const [projects, setProjects] = useState<Project[]>([blankProj()]);
    const [certs, setCerts] = useState("");

function updateExp(i: number, key: keyof Experience, val: any) {
  setExp((p) => p.map((e, idx) => (idx === i ? { ...e, [key]: val } : e)));
}
function updateButtet(ei: number, bi: number, val: string) {
  setExp((p) =>
    p.map((e, i) =>
      i === ei
        ? { ...e, bullets: e.bullets.map((b, j) => (j === bi ? val : b)) }
        : e,
    ),
  );
}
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
      async function handlerManualBuild() {
        setError("");
        setResult(null);
        if (mode === "improve" && !file) {
          return setError("Please upload your resume pdf.");
        }

        if (mode === "manual" && !basics.name.trim()) {
          return setError("Please Enter your name");
        }
        setLoading(true);
        try {
          let payload: any = { mode };
          if (mode === "manual") {
            payload.formData = {
              ...basics,
              summary,
              experience,
              education,
              skills: {
                technical: techSkills
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
                soft: softSkills
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              },
              projects,
              certifications: certs
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
            };
          } else {
            payload.pdfBase64 = await toBase64(file!);
          }

          const { data } = await axios.post(
            `${import.meta.env.VITE_BACKEND_URL}/api/ai/build`,
            payload,
            {
              withCredentials: true,
            },
          );

          setResult(data);
          setUser(data.user);
          <ToastCustom text="Your resume is ready to go 🎉"/>

        } catch (error: any) {
          setError(error?.response?.data?.message || "Failed to build resume");
        } finally {
          setLoading(false);
        }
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
                import.meta.env.VITE_BACKEND_URL as string + "/api/ai/build",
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
              setUser(res.data.user)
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

        {mode === "manual" && (
          <div className="bg-white w-full p-4 rounded-md">
            <Section title="Personal Details">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
                <Field
                  label="Full Name"
                  value={basics.name}
                  onChange={(v: string) =>
                    setBasics((p) => ({ ...p, name: v }))
                  }
                  placeholder="John Doe"
                />
                <Field
                  label="Email"
                  value={basics.email}
                  onChange={(v: string) =>
                    setBasics((p) => ({ ...p, email: v }))
                  }
                  placeholder="John@Doe.com"
                />
                <Field
                  label="Phone"
                  value={basics.phone}
                  onChange={(v: string) =>
                    setBasics((p) => ({ ...p, phone: v }))
                  }
                  placeholder="+91 1234567890"
                />
                <Field
                  label="Location"
                  value={basics.location}
                  onChange={(v: string) =>
                    setBasics((p) => ({ ...p, location: v }))
                  }
                  placeholder="Ranchi, 812345"
                />
                <Field
                  label="Linkedin Url"
                  value={basics.linkedin}
                  onChange={(v: string) =>
                    setBasics((p) => ({ ...p, linkedin: v }))
                  }
                  placeholder="linkedin.com/in/msd"
                />
                <Field
                  label="Professinal Summary (AI will enhance it)"
                  value={summary}
                  onChange={setSummary}
                  placeholder="Brief summary of your experience and goals..."
                  textarea
                />
              </div>
            </Section>

            <Section title="Work Experience">
              {experience.map((exp, ei) => (
                <div key={ei} className="flex flex-col gap-3 ">
                  <div className="flex justify-between items-center">
                    <span className="text-xs  uppercase tracking-widest">
                      Position {ei + 1}
                    </span>
                    {experience.length > 1 && (
                      <button
                        onClick={() =>
                          setExp((p) => p.filter((_, i) => i !== ei))
                        }
                        className="text-red-400/60 hover:text-red-400 transition-colors"
                      >
                        <Trash size={14} />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field
                      label="Job Title"
                      value={exp.title}
                      onChange={(v: string) => updateExp(ei, "title", v)}
                      placeholder="Software Engineer"
                    />
                    <Field
                      label="Company"
                      value={exp.company}
                      onChange={(v: string) => updateExp(ei, "company", v)}
                      placeholder="Google"
                    />
                    <Field
                      label="Location"
                      value={exp.location}
                      onChange={(v: string) => updateExp(ei, "location", v)}
                      placeholder="Ranchi, jharkhand"
                    />
                    <Field
                      label="Start Date"
                      value={exp.startDate}
                      onChange={(v: string) => updateExp(ei, "startDate", v)}
                      placeholder="April 2026"
                    />
                    <Field
                      label="End Date"
                      value={exp.endDate}
                      onChange={(v: string) => updateExp(ei, "endDate", v)}
                      placeholder="April 2026"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest">
                      Key Achivements / Responsiblities
                    </label>
                    {exp.bullets.map((b, bi) => (
                      <div key={bi} className="flex gap-2">
                        <input
                          value={b}
                          onChange={(e) => updateButtet(ei, bi, e.target.value)}
                          placeholder={`Bullet ${
                            bi + 1
                          } - start with an action verb`}
                          className="input-field flex-1"
                        />
                        {exp.bullets.length > 1 && (
                          <button
                            onClick={() =>
                              updateExp(
                                ei,
                                "bullets",
                                exp.bullets.filter((_, j) => j !== bi),
                              )
                            }
                            className="text-red-400/50 hover:text-red-400 transition-colors"
                          >
                            <Trash size={13} />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      onClick={() =>
                        updateExp(ei, "bullets", [...exp.bullets, ""])
                      }
                      className="flex items-center justify-center rounded-md text-white/70 py-2 px-4 w-[20%]  cursor-pointer bg-blue-500"
                    >
                      <Plus size={10} /> Add Bullet
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={() => setExp((p) => [...p, blankExp()])}
                className="flex items-center justify-center rounded-md text-white/70 py-2 px-4 w-[20%]  cursor-pointer bg-blue-500"
              >
                <Plus size={10} /> Add Experience
              </button>
            </Section>

            <Section title="Education">
              {education.map((edu, ei) => (
                <div key={ei} className="flex flex-col gap-3 p-4 ">
                  <div className="flex justify-between items-center">
                    <span className="text-xs  uppercase tracking-widest">
                      Education {ei + 1}
                    </span>
                    {education.length > 1 && (
                      <button
                        onClick={() =>
                          setEdu((p) => p.filter((_, i) => i !== ei))
                        }
                        className="text-red-400/60 hover:text-red-400 transition-colors"
                      >
                        <Trash size={14} />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field
                      label="Degree"
                      value={edu.degree}
                      onChange={(v: string) =>
                        setEdu((p) =>
                          p.map((e, i) => (i === ei ? { ...e, degree: v } : e)),
                        )
                      }
                      placeholder="B.Tech CS"
                    />
                    <Field
                      label="School"
                      value={edu.school}
                      onChange={(v: string) =>
                        setEdu((p) =>
                          p.map((e, i) => (i === ei ? { ...e, school: v } : e)),
                        )
                      }
                      placeholder="IIT Bombay"
                    />
                    <Field
                      label="Location"
                      value={edu.location}
                      onChange={(v: string) =>
                        setEdu((p) =>
                          p.map((e, i) =>
                            i === ei ? { ...e, location: v } : e,
                          ),
                        )
                      }
                      placeholder="Mumbai, India"
                    />
                    <Field
                      label="Year"
                      value={edu.year}
                      onChange={(v: string) =>
                        setEdu((p) =>
                          p.map((e, i) => (i === ei ? { ...e, year: v } : e)),
                        )
                      }
                      placeholder="2026"
                    />

                    <Field
                      label="GPA (optional)"
                      value={edu.gpa}
                      onChange={(v: string) =>
                        setEdu((p) =>
                          p.map((e, i) => (i === ei ? { ...e, gpa: v } : e)),
                        )
                      }
                      placeholder="8.5/10"
                    />
                  </div>
                </div>
              ))}

              <button
                onClick={() => setEdu((p) => [...p, blankEdu()])}
                className="flex items-center justify-center rounded-md text-white/70 py-2 px-4 w-[20%]  cursor-pointer bg-blue-500"
              >
                <Plus size={10} /> Add Education
              </button>
            </Section>

            <Section title="skills">
              <Field
                label="Technical Skills (camma separated)"
                value={techSkills}
                onChange={setTech}
                placeholder="React, Node.js ...."
              />
              <Field
                label="Soft Skills (camma separated)"
                value={softSkills}
                onChange={setSoft}
                placeholder="Leadership, problem solving ...."
              />
            </Section>

            <Section title="Projects (Optional)">
              {projects.map((proj, pi) => (
                <div key={pi} className="flex flex-col gap-3 p-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs uppercase tracking-widest">
                      Project {pi + 1}
                    </span>
                    {projects.length > 1 && (
                      <button
                        onClick={() =>
                          setProjects((p) => p.filter((_, i) => i !== pi))
                        }
                        className="text-red-400/60 hover:text-red-400 transition-colors"
                      >
                        <Trash size={14} />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field
                      label="Project Name"
                      value={proj.name}
                      onChange={(v: string) =>
                        setProjects((p) =>
                          p.map((e, i) => (i === pi ? { ...e, name: v } : e)),
                        )
                      }
                      placeholder="Ai saas app"
                    />
                    <Field
                      label="Description"
                      value={proj.description}
                      onChange={(v: string) =>
                        setProjects((p) =>
                          p.map((e, i) =>
                            i === pi ? { ...e, description: v } : e,
                          ),
                        )
                      }
                      placeholder="Built with react and node.js..."
                      textarea
                    />
                    <Field
                      label="Link (optional)"
                      value={proj.link}
                      onChange={(v: string) =>
                        setProjects((p) =>
                          p.map((e, i) => (i === pi ? { ...e, link: v } : e)),
                        )
                      }
                      placeholder="github.com/pkc/project"
                    />
                  </div>
                </div>
              ))}

              <button
                onClick={() => setProjects((p) => [...p, blankProj()])}
                className="flex items-center justify-center rounded-md text-white/70 py-2 px-4 w-[20%]  cursor-pointer bg-blue-500"
              >
                <Plus size={10} /> Add Project
              </button>
            </Section>

            <Section title="Certifications (Optional)">
              <Field
                label="Certifications (comma seperated)"
                value={certs}
                onChange={setCerts}
                placeholder="AWS Developer, Google Analytics...."
              />
            </Section>
          </div>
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
                  <p className="text-sm leading-relaxed">{result.summary}</p>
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
                      <span className="font-semibold">Technical: </span>
                      {result.skills.technical.join(", ")}
                    </p>
                  )}
                  {result.skills.soft?.length > 0 && (
                    <p className=" text-xs mb-1">
                      <span className=" font-semibold">Soft: </span>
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
                      <p className=" text-xs mt-1">{p.description}</p>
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