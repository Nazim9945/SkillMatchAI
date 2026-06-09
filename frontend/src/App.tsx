import { Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import LoginPage from "./components/LoginPage";
import Navbar from "./components/Navbar";


function App() {
  return <>
    <Navbar/>
    <Routes>

      <Route path="/" element={<Homepage/>}/>
      <Route path="/login" element={<LoginPage/>}/>

     
    </Routes>
  </>
}
export default App;
