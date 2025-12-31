const Contact = () => {
  return (
    <div className="min-h-screen bg-[#0f1020] text-[#e0e7ff] px-6 py-14">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-[#c7d2fe] mb-6">
          Contact Us
        </h1>

        <p className="text-[#cbd5e1] mb-6">
          Have questions or want to collaborate with us? Reach out anytime.
        </p>

        <div className="bg-[#171833] border border-[#2b2d63] rounded-xl p-6 space-y-4">
          <p>
            📧 <span className="text-[#94a3b8]">Email:</span>{" "}
            <span className="text-[#c7d2fe]">info@sparkque.com</span>
          </p>

          <p>
            📞 <span className="text-[#94a3b8]">Phone:</span>{" "}
            <span className="text-[#c7d2fe]">+91 XXXXXXXXXX</span>
          </p>

          <p>
            📍 <span className="text-[#94a3b8]">Location:</span>{" "}
            <span className="text-[#c7d2fe]">India</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
