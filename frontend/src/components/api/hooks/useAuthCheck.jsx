import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess, logout } from "../redux/authSlice";
import api from "../axios";

const useAuthCheck = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/user/me", {
          withCredentials: true, // 🔥 MUST
        });

        dispatch(loginSuccess(res.data.user));
      } catch (err) {
        dispatch(logout());
      }
    };

    fetchUser();
  }, [dispatch]);
};

export default useAuthCheck;
