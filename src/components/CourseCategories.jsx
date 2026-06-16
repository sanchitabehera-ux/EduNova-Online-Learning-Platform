import {
    BriefcaseBusiness,
    BrainCircuit,
    Code2,
    TrendingUp,
    Shield,
    Cloud,
    Laptop,
    Palette,
    Landmark,
    Globe,
    HeartPulse,
    Rocket,
    Megaphone
} from "lucide-react";

function Categories() {
    const categories = [
        {
            title: "Artificial Intelligence",
            icon: BrainCircuit
        },
        {
            title: "Data Science",
            icon: TrendingUp
        },
        {
            title: "Business",
            icon: BriefcaseBusiness
        },
        {
            title: "Computer Science",
            icon: Code2
        },
        {
            title: "Information Technology",
            icon: Laptop
        },
        {
            title: "Cyber Security",
            icon: Shield
        },
        {
            title: "Design",
            icon: Palette
        },
        {
            title: "Digital Marketing",
            icon: Megaphone
        },
        {
            title: "Healthcare",
            icon: HeartPulse
        },
        {
            title: "Finance",
            icon: Landmark
        },
        {
            title: "Language Learning",
            icon: Globe
        },
        {
            title: "Personal Development",
            icon: Rocket
        },
    ];

    return (
        <div>
            <section id="explore" className="py-20 px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Categories Heading & Description */}
                    <div className="mb-12 text-center">
                        <h2 className="text-4xl font-semibold mb-4">
                            Explore Categories
                        </h2>
                        <p className="text-slate-400 mb-5">
                            Discover courses across technology, business, healthcare, design, and many more fields.
                        </p>
                    </div>
                    {/* Course Categories */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {
                            categories.map((category, index) => {
                                const Icon = category.icon;
                                return (
                                    <button
                                        key={index}
                                        className="group flex items-center gap-3 px-5 py-3 rounded-full border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md hover:border-violet-500 hover:scale-105 transition-all duration-300 cursor-pointer"
                                    >
                                        <Icon size={20} className="text-violet-400" />
                                        <span>{category.title}</span>
                                    </button>
                                );
                            })
                        }
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Categories;