import { Routes, Route, useLocation } from "react-router-dom";
import Login from "./components/page/Login";
import Home from "./components/Home";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import Register from "./components/page/Register";
import useAuthCheck from "./components/api/hooks/useAuthCheck";
import { Toaster } from "sonner";
import About from "./components/static/About.jsx";
import Contact from "./components/static/Contact.jsx";
import ProtectedRoute from "./components/api/ProtectedRoute.jsx";
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* main content */}
      <div className="flex-grow">
        {children}
      </div>

      <Footer />
    </div>
  );
};



function App() {
  useAuthCheck();
  return (
    <>
      <Toaster />
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
           <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
