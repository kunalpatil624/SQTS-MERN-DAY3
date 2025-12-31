import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { loginSuccess, setLoading } from "../api/redux/authSlice";
import api from "../api/axios";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Email and password are required");
      return;
    }

    try {
      dispatch(setLoading(true));
      const res = await api.post("/user/login", form, {
        withCredentials: true,
      });

      dispatch(loginSuccess(res.data.user));
      toast.success("Login successful");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1020] flex items-center justify-center px-6 text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-4xl bg-[#171833] rounded-2xl overflow-hidden border border-[#2b2d63]">

        {/* LEFT SIDE (ONLY COLOR CHANGED) */}
        <div className="hidden md:flex flex-col justify-center p-10 bg-[#1e1b4b] text-[#e0e7ff]">
          <h2 className="text-3xl font-bold mb-4">Welcome Back 👋</h2>
          <p className="text-base leading-relaxed text-[#c7d2fe]">
            Login to access Spark Que Tech Solutions platform and explore modern
            digital solutions built with the MERN stack.
          </p>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <div className="p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-[#c7d2fe] mb-6 text-center">
            Login to your account
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 mb-4 rounded bg-[#0f1020] border border-[#3b3f8c] text-white focus:outline-none focus:border-[#818cf8]"
            />

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 mb-6 rounded bg-[#0f1020] border border-[#3b3f8c] text-white focus:outline-none focus:border-[#818cf8]"
            />

            <button
              type="submit"
              className="w-full bg-[#818cf8] text-black py-3 rounded font-semibold hover:bg-[#6366f1] transition"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-center mt-5 text-[#a5b4fc]">
            Don’t have an account?{" "}
            <span
              className="cursor-pointer underline"
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
