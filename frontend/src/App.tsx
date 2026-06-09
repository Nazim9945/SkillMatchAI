import { Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import AccountPage from "./pages/AccountPage";


function App() {
  console.log(import.meta.env.VITE_GOOGLE_CLIENT_ID!);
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
