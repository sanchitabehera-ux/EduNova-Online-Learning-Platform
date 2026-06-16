import {
    CircleUserRound,
    Menu,
    X,
    Search,
    Moon,
    Sun
} from "lucide-react";
import { Link } from 'react-router-dom';
import { useState, useEffect } from "react";

import logo from "../assets/logo.png"

function Navbar({ darkMode, setDarkMode }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleTheme = () => {
        setDarkMode(!darkMode);
    }
    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY) {
                // Scrolling down
                setShowNavbar(false);
            } else {
                // Scrolling up
                setShowNavbar(true);
            }

            setLastScrollY(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [lastScrollY]);

    return (
        <div>
            {/* Navbar Section */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${showNavbar ? "translate-y-0" : "-translate-y-full"
                }`}>
                <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 bg-slate-900/30 backdrop-blur-md text-white border-b border-slate-800 gap-2 md:gap-5">
                    {/* Mobile Menu Button */}
                    <button
                        className="md:flex text-white focus:outline-none"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>

                    {/* Logo */}
                    <div className="flex items-center gap-2 font-bold text-2xl">
                        <img src={logo} alt="EduNova Logo" className="h-8 w-8" />
                        <span>EduNova</span>
                    </div>

                    {/* Search Bar */}
                    <div className=" hidden md:flex relative w-full max-w-sm px-14 py-2 rounded-full bg-slate-800/50 border border-slate-700 hover:border-violet-500 hover:bg-violet-500/10 transition-duration-300 focus-within:ring-2 focus-within:ring-violet-500 cursor-pointer">
                        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="What do you want to learn?"
                            className="w-full bg-transparent text-slate-300 placeholder:text-slate-500 focus:outline-none"
                        />
                    </div>

                    <div className="hidden md:flex items-center gap-10 max-w-7xl mx-auto">
                        {/* Nav Links */}
                        <ul className="flex gap-10">
                            <li><a href="#explore" className="hover:text-purple-400 focus:underline transition duration-300">Explore</a>
                            </li>
                            <li><a href="#getcertified" className="hover:text-purple-400 focus:underline transition duration-300">Get Certified</a>
                            </li>
                        </ul>
                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full border border-slate-700 hover:border-violet-500 hover:bg-violet-500/10 transition duration-300 cursor-pointer"
                        >
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                    </div>

                    {/* Sign in Button */}
                    <Link to="/login">
                        <button className="border border-slate-700 text-white px-3 md:px-5 py-2 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition-duration-300 cursor-pointer">
                            <CircleUserRound className="w-5 h-5 text-violet-500 inline-block mr-2" />
                            Sign in
                        </button>
                    </Link>
                    <Link to="/login">
                        <button className="bg-violet-600 text-white py-2 px-3 md:px-6 rounded-xl hover:bg-violet-700 transition duration-300 cursor-pointer">
                            Join Now
                        </button>
                    </Link>
                </nav>

                {
                    isMenuOpen && (
                        <div className="md:flex mt-4 flex flex-col gap-4 bg-slate-900 border-b border-slate-800">
                            <ul className="flex flex-col items-center gap-6 py-6">
                                <li><a href="#home">Home</a></li>
                                <li><a href="#categories">Categories</a></li>
                                <li><a href="#findCourses">Find Courses</a></li>
                                <li><a href="#getcertified">Get Certified</a></li>
                                <li><a href="#about">About Us</a></li>
                                <li><a href="#contact">Contact</a></li>
                                <li><button
                                    onClick={toggleTheme}
                                    className="md:hidden focus:outline-none"
                                >
                                    {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                                    <span className="ml-2">
                                        {darkMode ? "Light Mode" : "Dark Mode"}
                                    </span>
                                </button>
                                </li>
                            </ul>
                        </div>
                    )
                }
            </header>
        </div>
    );
}

export default Navbar;