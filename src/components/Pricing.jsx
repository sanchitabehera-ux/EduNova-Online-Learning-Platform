import { Check } from "lucide-react";

function Pricing() {
    const plans = [
        {
            name: "Free",
            price: "$0",
            description: "Perfect for getting started.",
            popular: false,
            features: [
                "Task Management",
                "Basic Notes",
                "Flashcards",
                "Progress Tracking"
            ],
        },
        {
            name: "⭐ Pro",
            price: "$9.99/mo",
            description: "For serious learners.",
            popular: true,
            features: [
                "All Free Plan Features",
                "AI Notes Assistant",
                "Unlimited Flashcards",
                "Advanced Analytics",
                "Priority Support",
                "Customizable Workspaces"
            ]
        },
        {
            name: "Premium",
            price: "$19.99/mo",
            description: "For study groups.",
            popular: false,
            features: [
                "All Pro Plan Features",
                "Team Collaboration",
                "Shared Workspaces",
                "Group Analytics",
                "Early Access to New Features",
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
                            Flexible pricing plans for every learner
                        </h2>
                        <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                            Start free and upgrade when you're ready.
                            Choose the plan that matches your study goals.
                        </p>
                    </div>
                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`
                            rounded-2xl p-8 mb-6 relative hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300
                            ${plan.popular
                                        ? "bg-violet-500/10 border-2 border-violet-500 scale-105 py-12 px-8"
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
                                <p className="text-3xl font-bold mb-4">
                                    {plan.price}
                                </p>
                                {/* Plan Description */}
                                <p className="text-slate-400 mb-6">
                                    {plan.description}
                                </p>
                                {/* Plan Features */}
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-slate-300">
                                            <Check className="w-5 h-5 text-violet-500" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                {/* Select Plan Button */}
                                <button className={`
                                w-full py-3 rounded-xl font-semibold cursor-pointer
                                ${plan.popular
                                        ? "bg-violet-500 hover:bg-violet-600 transition duration-300"
                                        : "bg-slate-800 hover:bg-slate-700 transition duration-300"
                                    }`}>
                                    Get Started
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Pricing;