import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_AND_POINT } from "../api/utills/constand";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${USER_API_AND_POINT}/register`,
        form,
        { withCredentials: true }
      );

      toast.success("Registration successful ✅");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1020] flex items-center justify-center px-6 text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-4xl bg-[#171833] rounded-2xl overflow-hidden border border-[#2b2d63]">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center p-10 bg-[#312e81] text-[#e0e7ff]">
          <h2 className="text-3xl font-bold mb-4">Join SQTS 🚀</h2>
          <p className="text-base leading-relaxed text-[#c7d2fe]">
            Create your account to get started with Spark Que Tech Solutions.
            Experience modern, secure, and scalable digital solutions.
          </p>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <div className="p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-[#c7d2fe] mb-6 text-center">
            Create your account
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-3 mb-4 rounded bg-[#0f1020] border border-[#3b3f8c] text-white focus:outline-none focus:border-[#818cf8]"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 mb-4 rounded bg-[#0f1020] border border-[#3b3f8c] text-white focus:outline-none focus:border-[#818cf8]"
            />

            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 mb-6 rounded bg-[#0f1020] border border-[#3b3f8c] text-white focus:outline-none focus:border-[#818cf8]"
            />

            <button
              disabled={loading}
              className="w-full bg-[#818cf8] text-black py-3 rounded font-semibold hover:bg-[#6366f1] transition"
            >
              {loading ? "Creating..." : "Register"}
            </button>
          </form>

          <p className="text-sm text-center mt-5 text-[#a5b4fc]">
            Already have an account?{" "}
            <span
              className="cursor-pointer underline"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
