import useContextData from "@/context/store"
import { Navigate, Outlet} from "react-router";



const ProtectedRoutes=()=>{

    const {isAuth}=useContextData();
    
    if(!isAuth){
     return  <Navigate to={'/login'} replace/>
        
    }


    return <Outlet/>
}
export default ProtectedRoutes