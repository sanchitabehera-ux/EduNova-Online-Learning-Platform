import {
    Calendar,
    BookOpen,
    Brain,
    FileQuestion,
    BarChart3
} from "lucide-react";

function Courses() {
    const features = [
        {
            icon: Calendar,
            title: "Smart Task Planner",
            description: "Plan your day, set priorities and never miss a deadline."
        },
        {
            icon: BookOpen,
            title: "AI Notes Assistant",
            description: "Take notes, organize information and never lose important insights."
        },
        {
            icon: Brain,
            title: "Flashcards",
            description: "Revise faster with AI-generated flashcards."
        },
        {
            icon: FileQuestion,
            title: "Quizzes",
            description: "Test your knowledge with interactive quizzes tailored to your study material."
        },
        {
            icon: BarChart3,
            title: "Progress Tracker",
            description: "Track your learning progress and stay consistent."
        }
    ];
    return (
        <div>
            <section className="py-32 px-6 mx-auto">
                <div>
                    {/* Features Heading */}
                    <h2 className="text-4xl font-semibold text-center mb-6">
                        Everything you need to stay ahead
                    </h2>
                    {/* Feature Description */}
                    <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                        Powerful features designed to help you study smarter, not harder.</p>
                </div>
                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto max-w-6xl">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={feature.title}
                                className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-2xl p-6 gap-4 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300">
                                <Icon className="w-10 h-10 text-violet-500 mb-6" />
                                <h3 className="text-xl font-semibold mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-400">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

export default Courses;