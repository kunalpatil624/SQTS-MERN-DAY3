import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0f1020] flex items-center justify-center px-6">
      <div className="max-w-3xl bg-[#171833] border border-[#2b2d63] rounded-3xl p-12 text-center shadow-xl">

        <h1 className="text-4xl font-bold text-[#c7d2fe] mb-6">
          Welcome to Spark Que Tech Solutions (SQTS)
        </h1>

        <p className="text-[#e0e7ff] text-lg leading-relaxed">
          Spark Que Tech Solutions (SQTS) is a forward-thinking IT company that
          delivers modern, scalable, and secure digital solutions. We help
          businesses transform ideas into high-quality web and software
          products.
        </p>

        <p className="text-[#a5b4fc] mt-5 text-lg">
          Our focus is on innovation, performance, and user experience—building
          technology that creates real impact.
        </p>

        <p className="text-[#818cf8] mt-8 italic">
          “Where innovation meets execution.”
        </p>

      </div>
    </div>
  );
};

export default Home;
