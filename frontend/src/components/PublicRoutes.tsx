import useContextData from "@/context/store";

import {  Navigate, Outlet} from "react-router";

const PublicRoutes = () => {
  const { isAuth } = useContextData();
  
  if (isAuth) {
  return <Navigate to={'/'} replace/>
  }

  return <Outlet/>
};
export default PublicRoutes;
