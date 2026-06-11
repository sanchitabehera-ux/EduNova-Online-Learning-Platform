function Footer() {
    return (
        <div>
            <footer className="border-t border-slate-800">
                <div className="max-w-6xl mx-auto py-16 px-6">
                    {/* Brand */}
                    <div className="text-center">
                        <div className="font-semibold text-2xl flex items-center gap-2 justify-center">
                            <span className="text-purple-500 text-3xl">✦ </span>TaskNova
                        </div>
                        <p className="text-gray-400 mt-4 mb-6">
                            Your AI-powered study companion for productivity and success.
                        </p>
                    </div>
                    {/* Footer Grid */}
                    <div className="grid md:grid-cols-3 gap-10 text-center">
                        {/* Products */}
                        <div>
                            <h3 className="font-semibold mb-4">Product</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#features" className="hover:text-purple-400 transition duration-300">Features</a></li>
                                <li><a href="#pricing" className="hover:text-purple-400 transition duration-300">Pricing</a></li>
                                <li><a href="#testimonials" className="hover:text-purple-400 transition duration-300">Testimonials</a></li>
                            </ul>
                        </div>
                        {/* Resources */}
                        <div>
                            <h3 className="font-semibold mb-4">Resources</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#faq" className="hover:text-purple-400 transition duration-300">FAQ</a></li>
                                <li><a href="#support" className="hover:text-purple-400 transition duration-300">Support</a></li>
                                <li><a href="#blog" className="hover:text-purple-400 transition duration-300">Blog</a></li>
                            </ul>
                        </div>
                        {/* Company */}
                        <div>
                            <h3 className="font-semibold mb-4">Company</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#about" className="hover:text-purple-400 transition duration-300">About</a></li>
                                <li><a href="#contact" className="hover:text-purple-400 transition duration-300">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    {/* Copyright Area */}
                    <div className=" border-t border-slate-800 text-center text-gray-500 mt-10 pt-6">
                        &copy; {new Date().getFullYear()} TaskNova. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Footer;