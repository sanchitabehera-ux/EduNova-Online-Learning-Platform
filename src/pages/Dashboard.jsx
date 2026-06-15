import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const stats = [
        {
            title: "Tasks Created",
            value: 24
        },
        {
            title: "Tasks Completed",
            value: 12
        },
        {
            title: "Pending Tasks",
            value: 12
        },
        {
            title: "Notes Taken",
            value: 32
        },
        {
            title: "Flashcards Created",
            value: 18
        },
        {
            title: "Quizzes Taken",
            value: 5
        }
    ];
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
                <p className="text-slate-400">Here's an overview of your productivity today.</p>
            </div>

            {/* Productivity Score */}
            <div className="bg-slate-900/30 backdrop-blur-md p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center max-w-sm mx-auto">
                <h3 className="text-slate-400 mb-4">
                    Productivity Score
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
                    Weekly Productivity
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
                        + Create New Task
                    </button>
                </div>
            </div>

            {/* Recent Tasks */}
            <div className="mt-10  max-w-5xl mx-auto">
                <h2 className="text-2xl font-semibold mb-4">Recent Tasks</h2>
                <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-800 p-6">
                    <div className="flex justify-between py-3 border-b border-slate-800">
                        <span className="text-slate-300 hover:text-violet-400 cursor-pointer">
                            Finish UI Design
                        </span>
                        <span className="text-green-400">Completed</span>
                    </div>

                    <div className="flex justify-between py-3 border-b border-slate-800">
                        <span className="text-slate-300 hover:text-violet-400 cursor-pointer">
                            Prepare Project Demo
                        </span>
                        <span className="text-yellow-400">Pending</span>
                    </div>

                    <div className="flex justify-between py-3">
                        <span className="text-slate-300 hover:text-violet-400 cursor-pointer">
                            Submit Internship Assignment
                        </span>
                        <span className="text-blue-400">In Progress</span>
                    </div>
                </div>
            </div>

        </div>
    );
}