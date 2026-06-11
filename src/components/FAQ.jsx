import {
    ChevronDown,
    ChevronRight
} from "lucide-react";

import { useState } from "react";

function FAQ() {
    const faqs = [
        {
            question: "Is TaskNova free to use?",
            answer: "Yes, TaskNova offers a free plan with essential study tools."
        },
        {
            question: "Can I upgrade later?",
            answer: "Absolutely. You can switch to Pro or Premium at any time."
        },
        {
            question: "Is there a free trial available for the Pro plan ?",
            answer: "Yes, we offer a 7-day free trial for our Pro plan. You can upgrade or cancel anytime during the trial period."
        },
        {
            question: "Does TaskNova work on mobile devices?",
            answer: "Yes, TaskNova is fully responsive and works across devices."
        },
        {
            question: "How does the AI Notes Assistant work?",
            answer: "Our AI Notes Assistant helps you organize and summarize your notes for better retention."
        }
    ];
    const [openFAQ, setOpenFAQ] = useState(null);

    return (
        <div>
            <section className="py-32 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* FAQ Heading & Description */}
                    <div>
                        <h2 className="text-4xl font-semibold text-center mb-6">
                            Frequently Asked Questions
                        </h2>
                        <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                            Got questions? We’ve got answers. Find out more about TaskNova and how it can help you study smarter.
                        </p>
                    </div>
                    {/* FAQ Accordions */}
                    <div>
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl mb-4 transition-all duration-500 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]">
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
                                    <div className="px-5 pb-5 text-gray-400">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default FAQ;