import { Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import AccountPage from "./pages/AccountPage";
import useContextData from "./context/store";


function App() {
  const {loading}=useContextData();
  if(loading){
    return <div className="min-h-screen flex items-center justify-center text-red-900 text-3xl">
      ...Loading
    </div>
  }
  return <>
    <Navbar/>
    <Routes>

      <Route path="/" element={<Homepage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/account" element={<AccountPage/>}/>

     
    </Routes>
  </>
}
export default App;
