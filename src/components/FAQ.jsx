import {
    ChevronDown,
    ChevronRight
} from "lucide-react";

import { useState } from "react";

function FAQ() {
    const faqs = [
        {
            question: "Do I get a certificate after completing a course?",
            answer: "Yes. You'll receive a certificate of completion for every eligible course you successfully finish."
        },
        {
            question: "Can I access courses after purchasing them?",
            answer: "Absolutely. Most EduNova courses come with lifetime access, allowing you to learn at your own pace whenever you want."
        },
        {
            question: "Are the courses suitable for beginners?",
            answer: "Yes. We offer beginner, intermediate, and advanced courses across multiple categories, so learners of all levels can get started."
        },
        {
            question: "Can I learn on mobile devices?",
            answer: "Yes. EduNova is fully responsive and works seamlessly across desktops, tablets, and smartphones."
        },
        {
            question: "How do I track my learning progress?",
            answer: "Your dashboard automatically tracks completed lessons, course progress, and achievements so you always know where you left off."
        },
        {
            question: "Are there any refunds available?",
            answer: "Yes. Eligible purchases are covered by our refund policy. Please review the refund terms before purchasing."
        },
        {
            question: "Do instructors provide support?",
            answer: "Many courses include instructor guidance, community discussions, and learning resources to help you succeed."
        }
    ];
    const [openFAQ, setOpenFAQ] = useState(null);

    return (
        <div>
            <section className="py-24 px-6 mb-16">
                <div className="max-w-6xl mx-auto">
                    {/* FAQ Heading & Description */}
                    <div className="flex flex-col justify-center items-center">
                        <div className="px-5 py-1 rounded-full border border-violet-500/70 bg-violet-500/10 text-violet-300 text-sm mb-6">FAQs</div>
                        <h2 className="text-4xl font-semibold text-center mb-6">
                            Frequently Asked Questions
                        </h2>
                        <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                            Got questions? We’ve got answers. Everything you need to know about learning, certificates, pricing, and getting started with EduNova.
                        </p>
                    </div>
                    {/* FAQ Accordions */}
                    <div>
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl mb-4 transition-all duration-300 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]">
                                {/* Question Row */}
                                <div
                                    onClick={() =>
                                        setOpenFAQ(
                                            openFAQ === index ? null : index)
                                    }
                                    className="flex justify-between items-center p-6 cursor-pointer">
                                    <h3 className="text-lg font-semibold">
                                        {faq.question}
                                    </h3>
                                    <span>
                                        <ChevronDown className={`w-6 h-6 text-violet-500 transition-transform duration-300 ${openFAQ === index ? "rotate-180" : ""
                                            }`} />
                                    </span>
                                </div>
                                {/* Answer */}
                                {openFAQ === index && (
                                    <div className="border-t border-slate-700 pt-4 mt-4 px-5 pb-5 text-gray-400">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-16">
                        <h3 className="text-2xl font-semibold mb-3">
                            Still have questions?
                        </h3>

                        <p className="text-slate-400 mb-6">
                            Our team is here to help you choose the right learning path.
                        </p>

                        <button className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 transition">
                            Contact Support
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default FAQ;