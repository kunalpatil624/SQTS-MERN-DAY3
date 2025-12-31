import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0f1020] text-[#a5b4fc] text-center py-6 mt-auto border-t border-[#2b2d63]">
      <div className="flex justify-center gap-6 text-sm mb-2">
        <Link to="/about" className="hover:text-[#c7d2fe]">
          About Us
        </Link>
        <Link to="/contact" className="hover:text-[#c7d2fe]">
          Contact
        </Link>
      </div>

      <p className="text-sm">
        © {new Date().getFullYear()} Spark Que Tech Solutions
      </p>

      <p className="text-xs mt-1 text-[#94a3b8]">
        Email: info@sparkque.com | Phone: +91 XXXXXXXXXX
      </p>
    </footer>
  );
};

export default Footer;
