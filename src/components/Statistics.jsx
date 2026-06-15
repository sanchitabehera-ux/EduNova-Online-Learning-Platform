import {
    Brain,
    GraduationCap,
    Award, 
    BookOpenText,
    ChartNoAxesColumnIncreasing,
    Hourglass
} from "lucide-react"

function Statistics() {
    const stats = [
        {
            number: "15K+",
            label: "Active Learners"
        },
        {
            number: "92%",
            label: "Course Completion",
        },
        {
            number: "4.9★",
            label: "Average Rating",
        },
        {
            number: "120+",
            label: "Expert-Led Courses",
        },
    ];

    return (
        <div>
            <section className="px-8 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-indigo-950 via-purple-900 to-violet-800 border border-white/10">
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-md" />
                        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
                        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />

                        {/* Floating Icons */}
                        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block">
                            <div className="flex flex-col gap-8">
                                <div style={{ animationDelay: "0s" }} className="absolute right-56 bottom-30 w-16 h-16 animate-[float_4s_ease-in-out_infinite] flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 opacity-50 shadow-lg">
                                    <Brain className="text-2xl text-violet-300" />
                                </div>
                                <div style={{ animationDelay: "1s" }} className="absolute right-36 bottom-3 w-16 h-16 animate-[float_4s_ease-in-out_infinite] flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 opacity-50 shadow-lg">
                                    <GraduationCap className="text-2xl text-violet-300" />
                                </div>
                                <div style={{ animationDelay: "2s" }} className="absolute right-1 -bottom-14 w-16 h-16 animate-[float_4s_ease-in-out_infinite] flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 opacity-50 shadow-lg">
                                    <Award className="text-2xl text-violet-300" />
                                </div>
                                <div style={{ animationDelay: "3s" }} className="absolute right-8 bottom-20 w-16 h-16 animate-[float_4s_ease-in-out_infinite] flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 opacity-50 shadow-lg">
                                    <BookOpenText className="text-2xl text-violet-300" />
                                </div>
                                <div style={{ animationDelay: "4s" }} className="absolute right-48 top-14 w-16 h-16 animate-[float_4s_ease-in-out_infinite] flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 opacity-50 shadow-lg">
                                    <ChartNoAxesColumnIncreasing className="text-2xl text-violet-300" />
                                </div>
                                <div style={{ animationDelay: "5s" }} className="absolute right-12 top-32 w-16 h-16 animate-[float_4s_ease-in-out_infinite] flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 opacity-50 shadow-lg">
                                    <Hourglass className="text-2xl text-violet-300" />
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 p-8 md:p-10 lg:p-12">
                            <div className="max-w-3xl">
                                <h2 className="text-4xl md:text-5xl font-bold">
                                    Learning That Delivers Results
                                </h2>

                                <p className="mt-4 text-lg text-blue-100">
                                    Join thousands of learners who have upgraded
                                    their skills, completed industry-focused courses,
                                    and accelerated their careers with EduNova.
                                </p>
                                <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {stats.map((stat, index) => (
                                        <div key={index} className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md p-4 transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
                                            <h3 className="text-2xl md:text-3xl font-bold">{stat.number}</h3>
                                            <p className="mt-2 text-blue-100">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-10">
                                    <button
                                        className="rounded-full bg-white px-6 py-3 font-semibold text-blue-950 transition-all duration-300 hover:scale-105 cursor-pointer"
                                    >
                                        Learn More →
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Statistics;

