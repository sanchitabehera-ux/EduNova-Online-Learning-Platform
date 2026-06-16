import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import CourseCategories from "./components/CourseCategories";
import Statistics from "./components/Statistics";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard";


import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

function HomePage({ darkMode, setDarkMode }) {

  return (
    <div className={
      darkMode
        ? "bg-linear-to-br from-violet-950 via-slate-950 to-purple-950 text-white min-h-screen transition-colors duration-500"
        : "bg-linear-to-br from-violet-400 via-slate-200 to-purple-400 text-slate-900 min-h-screen transition-colors duration-500"
    }>
      {/* Navbar Section */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <main className="pt-20">
        {/* Hero Section */}
        <Hero />

        {/* Courses Section */}
        <Courses />

        {/* Course Categories */}
        <CourseCategories />

        {/* Statistics Section */}
        <Statistics />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Pricing Section */}
        <Pricing />

        {/* FAQ Section */}
        <FAQ />

      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme
      ? JSON.parse(savedTheme)
      : true;
  });

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(darkMode));
  }, [darkMode]);
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<HomePage
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App