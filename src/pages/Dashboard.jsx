import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const stats = [
        {
            title: "Courses Enrolled",
            value: 12
        },
        {
            title: "Courses Completed",
            value: 8
        },
        {
            title: "Certificates Earned",
            value: 4
        },
        {
            title: "Lessons Watched",
            value: 35
        },
        {
            title: "Practice Quizzes",
            value: 18
        },
        {
            title: "Learning Time",
            value: "120 hrs"
        }
    ];
    const courseProgress = [
        {
            title: "React.js — The Complete Guide",
            progress: 75
        },
        {
            title: "AI for Beginners — Gen AI",
            progress: 50
        },
        {
            title: "UI/UX Design Fundamentals",
            progress: 35
        },
        {
            title: "JavaScript Advanced Concepts",
            progress: 20
        },
    ];
    const getProgressColor = (progress) => {
        if (progress === 100) return "text-purple-400";
        if (progress >= 75) return "text-green-400";
        if (progress >= 50) return "text-yellow-400";
        if (progress >= 25) return "text-orange-400";
        return "text-red-400";
    };
    const userName = localStorage.getItem("userName");
    const formattedName =
        userName?.charAt(0).toUpperCase() +
        userName?.slice(1);

    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("userName");
        navigate("/login");
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-purple-950 via-slate-950 to-violet-950 text-white p-8">
            {/* Welcome Section */}
            <div className="max-w-4xl mx-auto bg-slate-900/50 backdrop-blur-md rounded-lg shadow-lg p-6 mb-15">
                <div className="flex items-center justify-between">
                    <h1 className="text-4xl font-bold mb-2">Welcome Back {formattedName} 👋</h1>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-all cursor-pointer"
                    >
                        Logout
                    </button>
                </div>
                <p className="text-slate-400">Stay on track with your enrolled courses and learning goals.</p>
            </div>

            {/* Productivity Score */}
            <div className="bg-slate-900/30 backdrop-blur-md p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center max-w-sm mx-auto">
                <h3 className="text-slate-400 mb-4">
                    Learning Progress
                </h3>

                <div className="relative w-32 h-32">
                    <svg
                        className="w-32 h-32 -rotate-90"
                        viewBox="0 0 120 120"
                    >
                        {/* Background Circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r="50"
                            fill="none"
                            stroke="#1e293b"
                            strokeWidth="10"
                        />

                        {/* Progress Circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r="50"
                            fill="none"
                            stroke="#8b5cf6"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray="314"
                            strokeDashoffset="78.5"
                        />
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold">
                            75%
                        </span>
                    </div>
                </div>

                <p className="text-slate-400 mt-4">
                    5 of 7 Courses Completed
                </p>
            </div>

            {/* Statistic Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-10">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-lg shadow-lg p-6 py-12">
                        <h2 className="text-2xl font-bold">{stat.value}</h2>
                        <p className="text-slate-300">{stat.title}</p>
                    </div>
                ))}
                <div className="mt-5">
                    <button className="bg-violet-500/10 border-2 border-violet-500 px-6 py-3 rounded-xl hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300 cursor-pointer">
                        Browse Courses
                    </button>
                </div>
            </div>

            {/* Recent Tasks */}
            <div className="mt-10  max-w-5xl mx-auto">
                <h2 className="text-2xl font-semibold mb-4">Continue Learning</h2>
                <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-800 p-6">
                    {courseProgress.map((course, index) => (
                        <div
                            key={index}
                            className={`flex justify-between py-3 ${index !== courseProgress.length - 1
                                    ? "border-b border-slate-800"
                                    : ""
                                }`}>
                            <span className="text-slate-300 hover:text-violet-400 cursor-pointer">
                                {course.title}
                            </span>
                            <span className={getProgressColor(course.progress)}>
                                {course.progress}% Complete
                            </span>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}