import logo from "../assets/logo.png"

function Footer() {
    return (
        <div>
            <footer className="border-t border-slate-800">
                <div className=" max-w-6xl mx-auto py-16 px-6">
                    {/* Brand */}
                    <div className="text-center">
                        <div className="font-semibold text-3xl flex items-center gap-2 justify-center">
                            <img src={logo} alt="EduNova Logo" className="h-8 w-8" />
                            <span>EduNova</span>
                        </div>
                        <p className="text-slate-400 mt-4 mb-6">
                            Learn in-demand skills from industry experts and advance your career with flexible online courses.
                        </p>
                    </div>
                    {/* Footer Grid */}
                    <div className="grid md:grid-cols-4 gap-10 text-center">
                        {/* Learn */}
                        <div>
                            <h3 className="font-semibold mb-4">Learn</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#allCourses" className="hover:text-purple-400 focus:underline transition duration-300">All Courses</a></li>
                                <li><a href="#categories" className="hover:text-purple-400 focus:underline transition duration-300">Categories</a></li>
                                <li><a href="#certificates" className="hover:text-purple-400 focus:underline transition duration-300">Certificates</a></li>
                                <li><a href="#pricing" className="hover:text-purple-400 focus:underline transition duration-300">Pricing</a></li>
                            </ul>
                        </div>
                        {/* Resources */}
                        <div>
                            <h3 className="font-semibold mb-4">Resources</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#faq" className="hover:text-purple-400 focus:underline transition duration-300">FAQ</a></li>
                                <li><a href="#blog" className="hover:text-purple-400 focus:underline transition duration-300">Blog</a></li>
                                <li><a href="#learningPath" className="hover:text-purple-400 focus:underline transition duration-300">Learning Path</a></li>
                                <li><a href="#support" className="hover:text-purple-400 focus:underline transition duration-300">Support</a></li>
                            </ul>
                        </div>
                        {/* Categories */}
                        <div>
                            <h3 className="font-semibold mb-4">Popular Categories</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#webdev" className="hover:text-purple-400 focus:underline transition duration-300">Web Development</a></li>
                                <li><a href="#ds" className="hover:text-purple-400 focus:underline transition duration-300">Data Science</a></li>
                                <li><a href="#design" className="hover:text-purple-400 focus:underline transition duration-300">UI/UX Design</a></li>
                                <li><a href="#digitalMarketing" className="hover:text-purple-400 focus:underline transition duration-300">Digital Marketing</a></li>
                            </ul>
                        </div>
                        {/* Company */}
                        <div>
                            <h3 className="font-semibold mb-4">Company</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#about" className="hover:text-purple-400 focus:underline transition duration-300">About Us</a></li>
                                <li><a href="#contact" className="hover:text-purple-400 focus:underline transition duration-300">Contact</a></li>
                                <li><a href="#career" className="hover:text-purple-400 focus:underline transition duration-300">Career</a></li>
                                <li><a href="#privacy" className="hover:text-purple-400 focus:underline transition duration-300">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>
                    {/* Copyright Area */}
                    <div className=" flex flex-col border-t border-slate-800 mt-10 pt-6">
                        <p className="text-center text-slate-400 pb-4">
                            Helping learners build skills and careers worldwide.
                        </p>
                        <div className="flex justify-between text-sm text-slate-500 mt-8">
                            <span>&copy; {new Date().getFullYear()} EduNova. All rights reserved.</span>
                            <span>Terms of Service • Privacy Policy • Cookie Policy</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Footer;