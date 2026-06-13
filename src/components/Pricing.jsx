import { CheckCircle } from "lucide-react";

function Pricing() {
    const plans = [
        {
            name: "Free",
            price: "$0",
            description: "Perfect for exploring courses and building your learning habit.",
            popular: false,
            button: "Start for Free",
            features: [
                "Access to Free Courses",
                "Course Progress Tracking",
                "Community Discussions",
                "Basic Quizzes",
                "Learning Dashboard"
            ],
        },
        {
            name: "⭐ Pro",
            price: "$19.99/mo",
            oldPrice:"$29.99/mo",
            description: "Ideal for dedicated learners looking to accelerate their growth.",
            popular: true,
            button: "Upgrade to Pro",
            features: [
                "Everything in Free",
                "Unlimited Course Access",
                "Course Completion Certificates",
                "AI Study Assistant",
                "Downloadable Resources",
                "Priority Support"
            ]
        },
        {
            name: "Premium",
            price: "$39.99/mo",
            oldPrice: "$49.99/mo",
            description: "Designed for career-focused learners and professionals.",
            popular: false,
            button: "Get Premium",
            features: [
                "Everything in Pro",
                "Personalized Learning Paths",
                "Industry Projects",
                "Career Guidance Sessions",
                "Exclusive Masterclasses",
                "Premium Support"
            ]
        }
    ];
    return (
        <div>
            <section className="py-32 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Pricing Heading & Description */}
                    <div>
                        <h2 className="text-4xl font-semibold text-center mb-6">
                            Choose the learning plan that fits your goals
                        </h2>
                        <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                            Start learning for free and unlock premium features as you grow.
                            Whether you're exploring a new skill or preparing for your career, there's a plan for you.
                        </p>
                    </div>
                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`
                            flex flex-col rounded-2xl p-8 mb-6 relative hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300
                            ${plan.popular
                                        ? "bg-violet-500/10 border-2 border-violet-500 py-10 px-8"
                                        : "bg-slate-900/30 backdrop-blur-md border border-slate-800"
                                    }`}>
                                {/* Badge */}
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-violet-500 text-white text-sm font-bold py-1 px-3 rounded-full">
                                            Most Popular
                                        </span>
                                    </div>
                                )}
                                {/* Plan Name */}
                                <h3 className="text-2xl font-semibold mb-3">
                                    {plan.name}
                                </h3>
                                {/* Plan Price */}
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-3xl font-bold">{plan.price}</span>
                                    <span className="line-through text-xl text-slate-400">
                                        {plan.oldPrice}
                                    </span>
                                </div>
                                {/* Plan Description */}
                                <p className="text-slate-400 mb-6">
                                    {plan.description}
                                </p>
                                {/* Plan Features */}
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-slate-300">
                                            <CheckCircle className="w-5 h-5 text-violet-500" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                {/* Select Plan Button */}
                                <button className={`
                                w-full py-3 rounded-xl font-semibold cursor-pointer mt-auto
                                ${plan.popular
                                        ? "bg-violet-500 hover:bg-violet-600 transition duration-300"
                                        : "bg-slate-800 hover:bg-slate-700 transition duration-300"
                                    }`}>
                                    {plan.button}
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-slate-400 text-sm">
                            <span>✓ Secure Payment</span>
                            <span>✓ Cancel anytime</span>
                            <span>✓ Trusted by 10,000+ learners</span>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Pricing;