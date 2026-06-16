import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import axios from "axios";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import ToastCustom from "@/helper/ToastCustom";
interface User {
  _id: string;
  name: string;
  email: string;
  image: string;
  freeRequest: number;
}
interface AppContext {
  user: User | null;
  loading: boolean;
  isAuth: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setIsAuth: React.Dispatch<React.SetStateAction<boolean>>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  LogoutUser: () => void;
}

const Ctx = createContext<AppContext | null>(null);

export const Provider = ({ children }: { children: ReactNode }) => {
  const navigate=useNavigate()
  const [loading, setLoading] = useState(false);
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/me`,
        {
          withCredentials: true,
        },
      );
      setUser(res.data.user);
      setIsAuth(true);
      <ToastCustom text="User Logged In"/>
    } catch (error) {
      console.log(error);
      toast.error("Error While Login", { position: "bottom-right" });
    } finally {
      setLoading(false);
    }
  };
  const LogoutUser = async () => {
    await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/user/logout`,
      {},
      {
        withCredentials: true,
      },
    );

    setUser(null);
    setIsAuth(false);

    toast.success("Logged Out", { position: "bottom-right" });
    navigate('/')
  };
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <Ctx.Provider
      value={{
        loading,
        setLoading,
        isAuth,
        setIsAuth,
        user,
        setUser,
        LogoutUser,
      }}
    >
      {children}
    </Ctx.Provider>
  );
};

const useContextData = (): AppContext => {
  const context = useContext(Ctx);
  if (!context) {
    throw new Error("Data must be used within AppProvider");
  }

  return context;
};
export default useContextData;
