import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../api/redux/authSlice";
import api from "../api/axios";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await api.post("/user/logout", {}, { withCredentials: true });
    } catch (err) {}

    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-[#0f1020] text-[#e0e7ff] px-10 py-4 flex justify-between items-center border-b border-[#2b2d63]">
      
      {/* LOGO */}
      <h3
        className="text-lg font-bold cursor-pointer text-[#c7d2fe]"
        onClick={() => navigate("/")}
      >
        SQTS
      </h3>

      {/* RIGHT SIDE */}
      <ul className="flex gap-6 text-sm items-center">

        {/* ADMIN */}
        {isAuthenticated && user?.role === "admin" && (
          <>
            <li className="hover:text-[#c7d2fe]">
              <Link to="/admin/dashboard">Dashboard</Link>
            </li>
            <li
              onClick={handleLogout}
              className="cursor-pointer text-[#fca5a5] hover:text-[#fecaca]"
            >
              Logout
            </li>
          </>
        )}

        {/* NORMAL USER */}
        {isAuthenticated && user?.role !== "admin" && (
          <>
            <li className="hover:text-[#c7d2fe]">
              <Link to="/about">About Us</Link>
            </li>
            <li className="hover:text-[#c7d2fe]">
              <Link to="/contact">Contact</Link>
            </li>
            <li
              onClick={handleLogout}
              className="cursor-pointer text-[#fca5a5] hover:text-[#fecaca]"
            >
              Logout
            </li>
          </>
        )}

        {/* NOT LOGGED IN */}
        {!isAuthenticated && (
          <li className="hover:text-[#c7d2fe]">
            <Link to="/login">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
