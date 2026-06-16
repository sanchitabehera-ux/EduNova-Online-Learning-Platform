import loginBg2 from "../assets/loginBg2.jpg";
import logo from "../assets/logo.png"

import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        const savedEmail = localStorage.getItem("userEmail");
        if (savedEmail) {
            setEmail(savedEmail);
            setRememberMe(true);
        }
    }, []);

    const handleLogin = () => {
        if (!email || !password) {
            alert("Please fill all the fields");
            return;
        }
        // Remember Me logic
        if (rememberMe) {
            localStorage.setItem("userEmail", email);
        } else {
            localStorage.removeItem("userEmail");
        }
        const userName = email.split("@")[0];
        localStorage.setItem("userName", userName);
        localStorage.setItem("isLoggedIn", "true");
        navigate("/dashboard");
    };

    return (
        <div
            className="min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${loginBg2})` }}
        >
            <div className="min-h-screen bg-slate-900/40 flex items-center justify-center">

                {/* Login Card */}
                <div className="w-full max-w-sm px-8 py-5 rounded-3xl bg-white/2 backdrop-blur-xl shadow-2xl border border-white/10">
                    {/* Login Form */}
                    <div className="text-center text-white">
                        <div className="flex items-center justify-center gap-2 text-lg font-medium opacity-80 mb-5">
                            <img src={logo} alt="EduNova Logo" className="h-8 w-8" />
                            <span>EduNova</span>
                        </div>


                        <div className="mt-6 mb-4">
                            <h1 className="text-3xl font-bold ">Welcome Back!</h1>
                            <p className="text-slate-300 mt-2">
                                Sign in to continue your learning journey.
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 mb-8"></div>
                        <div className="space-y-5 mb-8">
                            {/* Email */}
                            <div className="relative">
                                <Mail
                                    size={20}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400"
                                />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email Address"
                                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm placeholder:text-slate-400 focus:border-violet-500 focus:bg-white/10 focus:outline-none transition-all duration-300 hover cursor-pointer hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]"
                                />
                            </div>
                            {/* Password */}
                            <div className="relative">
                                <Lock
                                    size={20}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400"
                                />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm placeholder:text-slate-400 focus:border-violet-400 focus:bg-white/10 focus:outline-none transition-all duration-300 hover cursor-pointer hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-violet-400 hover:text-white transition-colors duration-300 cursor-pointer"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={() => setRememberMe(!rememberMe)}
                                        className="h-4 w-4 rounded-xl accent-violet-500 cursor-pointer"
                                    />
                                    <span>Remember Me</span>
                                </label>
                                <button
                                    type="button"
                                    className="text-sm text-violet-400 hover:text-violet-300 transition-colors cursor-pointer">
                                    Forgot Password ?
                                </button>
                            </div>
                        </div>
                        <button
                            onClick={handleLogin}
                            className="w-full bg-violet-600 text-white py-3 px-5 rounded-xl hover:bg-violet-700 transition duration-300 cursor-pointer"
                        >
                            Sign In
                        </button>
                        <div className="flex items-center my-6">
                            <div className="flex-1 h-px bg-white/10"></div>
                            <span className="text-sm px-4 text-slate-400">or</span>
                            <div className="flex-1 h-px bg-white/10"></div>
                        </div>
                        <button className="w-full bg-white/10 border border-slate-700 text-white py-3 px-5 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition duration-300 cursor-pointer">
                            Continue with Google
                        </button>
                        <div className="flex justify-center mt-6 gap-2">
                            <span className="text-sm">New to EduNova ?</span>
                            <button
                                type="button"
                                className="text-sm text-violet-400 hover:text-violet-300 transition-color cursor-pointer">
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}