import { Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import AccountPage from "./pages/AccountPage";
import useContextData from "./context/store";
import ResumeAnalyser from "./pages/ResumeAnalyser";
import InterviewPrep from "./pages/InterviewPrep";
import JobFind from "./pages/JobFind";
import ResumeBuilder from "./pages/ResumeBuilder";
import ProtectedRoutes from "./components/ProtectedRoutes";
import PublicRoutes from "./components/PublicRoutes";


function App() {
  const {loading}=useContextData();
  if(loading){
    return (
      <div className="min-h-screen flex   items-center justify-center text-red-900 text-2xl">
        <div className="w-100 h-100 flex flex-col items-center justify-center gap-y-4 p-4">
          <div className="border bg-blue-900  animate-bounce w-20 h-20 rounded-full"></div>
          <div className="animate-pulse">Loading</div>
        </div>
      </div>
    );
  }
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route element={<PublicRoutes />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoutes />}>
          <Route path="/account" element={<AccountPage />} />
        </Route>

        <Route element={<ProtectedRoutes />}>
          <Route path="/resume-analyser" element={<ResumeAnalyser />} />
        </Route>

        <Route element={<ProtectedRoutes />}>
          <Route path="/resume-builder" element={<ResumeBuilder />} />
        </Route>

        <Route element={<ProtectedRoutes />}>
          <Route path="/job-search" element={<JobFind />} />
        </Route>

        <Route element={<ProtectedRoutes />}>
          <Route path="/prep" element={<InterviewPrep />} />
        </Route>
      </Routes>
    </>
  );
}
export default App;
