import { ScoreRing } from "@/helper/ring";
import type { Analysis } from "@/helper/types";
import {
  downloadReport,
  prioBg,
  prioColor,
  scoreBar,
  scoreColor,
  toBase64,
} from "@/helper/utils";
import axios from "axios";
import {
  CheckCircle2,
  ChevronRight,
  Download,
  Loader2,
  UploadIcon,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const ResumeAnalyser = () => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [result, setResult] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [mode,setMode]=useState<"normal" | "roast">("normal")

  const [loading, setLoading] = useState(false);
  const onDrop = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();

    console.log(e.dataTransfer);
  };
  const handleFileChange = async (event: any) => {
    const file = event.target.files[0];

    if (!file || file.type !== "application/pdf") {
      setError("Please upload a pdf file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Pdf must be less than 5 MB", { position: "bottom-right" });
      return setError("File size should be less than 5MB.");
    }

    setLoading(true);
    try {
      const pdf = await toBase64(file);
      const res = await axios.post(
        "http://localhost:3000/api/ai/analyse",
        {
          pdf,
          mode
        },
        { withCredentials: true },
      );

      console.log("data: ", res.data);
      setLoading(false);
      setResult(res.data.data);
    } catch (error: any) {
      console.log(error);
      setError(
        error?.response?.data?.message || "Analysis Failed. Please try again",
      );
      setLoading(false);
    }
  };
  return (
    <>
      <div className="absolute h-80 w-full bg-sky-200 inset-0 blur-[130px]"></div>
      <div className="flex flex-col items-center w-230 min-h-screen mx-auto  mt-25 relative">
        <input
          type="file"
          ref={fileRef}
          className="hidden"
          onChange={handleFileChange}
        />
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
        <button
          disabled={loading}
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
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
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={36} className="text-gray-600/40 animate-spin" />
            <p className="text-sm text-gray-600/40 ">
              Analysing your resume...
            </p>
          </div>
        )}

        {result && !loading && (
          <div className="p-6 flex items-center gap-6 flex-wrap bg-red-800 rounded-md mt-10 shadow-[-20px_-14px_30px_30px_rgba(0,0,0,0.12)]">
            <div className="relative flex items-center justify-center">
              <ScoreRing score={result.atsScore} />
              <div className="absolute flex flex-col items-center">
                <span
                  className={`text-2xl font-black ${scoreColor(
                    result.atsScore,
                  )}`}
                >
                  {result.atsScore}
                </span>
                <span className="text-[10px] text-white/30">ATS</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold mb-1">Overall Score</p>
              <p className="text-white/45 text-sm leading-relaxed">
                {result.summary}
              </p>
            </div>

            <div className="glass-card p-6 flex flex-col gap-4">
              <p className="text-xs text-white/30 uppercase tracking-widest">
                Score Breakdown
              </p>
              {Object.entries(result.scoreBreakdown).map(([key, val]) => (
                <div className="flex flex-col gap-1.5" key={key}>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60 capitalize">{key}</span>
                    <span className={`font-semibold ${scoreColor(val.score)}`}>
                      {val.score}
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-linear-to-r ${scoreBar(
                        val.score,
                      )} rounded-full transition-all duration-700`}
                      style={{ width: `${val.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-white/35">{val.feedback}</p>
                </div>
              ))}
            </div>

            <div className="glass-card p-6 flex flex-col gap-3">
              <p className="text-xs text-white/30 uppercase tracking-widest">
                Strenths
              </p>
              {result.strengths.map((s, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-sm text-white/60"
                >
                  <CheckCircle2
                    size={14}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />{" "}
                  {s}
                </div>
              ))}
            </div>

            <div className="glass-card p-6 flex flex-col gap-4">
              <p className="text-xs text-white/30 uppercase tracking-widest">
                Suggestions
              </p>
              {result.suggestions.map((s, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border flex flex-col gap-2 ${
                    prioBg[s.priority]
                    // prioBg["high"]
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-white/80">
                      {s.category}
                    </span>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-widest ${
                        prioColor[s.priority]
                        // prioColor["high"]
                      }`}
                    >
                      {s.priority}
                    </span>
                  </div>
                  <p className="text-sm text-white/50">{s.issue}</p>
                  <div className="flex items-start gap-2 text-sm text-white/70">
                    <ChevronRight
                      size={14}
                      className="shrink-0 mt-0.5 text-indigo-400"
                    />
                    {s.recommendation}
                  </div>
                </div>
              ))}
              <button
                onClick={() => downloadReport(result)}
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold bg-linear-to-r from-blue-800 to-emerald-600 cursor-pointer"
              >
                <Download size={16} /> Download Report
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ResumeAnalyser;
