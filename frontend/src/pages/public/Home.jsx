import Navbar from "../../components/public/Navbar.jsx";
import Hero from "../../components/public/Hero.jsx";
import About from "../../components/public/About.jsx";
import Skills from "../../components/public/Skills.jsx";
import Projects from "../../components/public/Projects.jsx";
import Experience from "../../components/public/Experience.jsx";
import Education from "../../components/public/Education.jsx";
import Certifications from "../../components/public/Certifications.jsx";
import Contact from "../../components/public/Contact.jsx";
import Footer from "../../components/public/Footer.jsx";

import useProfile from "../../hooks/useProfile.js";
import useRobotsMeta from "../../hooks/useRobotsMeta.js";

const Home = () => {
  useRobotsMeta("index, follow");
  const { profile } = useProfile();

  return (
    <main className="min-h-screen bg-white text-gray-800 dark:bg-[#0f111a] dark:text-gray-100">
      <Navbar profile={profile} />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </main>
  );
};

export default Home;

