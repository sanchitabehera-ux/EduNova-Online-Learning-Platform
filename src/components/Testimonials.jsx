import { Quote } from "lucide-react";

function Testimonials() {
    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Computer Science Student",
            content: "TaskNova has completely changed how I study. The AI-powered features help me stay organized and focused."
        },
        {
            name: "Michael Lee",
            role: "Engineering Student",
            content: "TaskNova has helped me manage my study schedule more effectively. The flashcard feature is particularly useful for quick revisions."
        },
        {
            name: "Emily Davis",
            role: "Business Student",
            content: "I love how TaskNova combines all the tools I need in one place. The notes assistant has been a game-changer for me."
        }
    ];
    return (
        <div>
            <section className="py-32 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Testimonials Heading & Description */}
                    <div>
                        <h2 className="text-4xl font-semibold text-center mb-6">
                            What students are saying about TaskNova
                        </h2>
                        <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                            Join thousands of students who have transformed their study routine with TaskNova.
                        </p>
                    </div>
                    {/* Testimonials Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.name}
                                className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-2xl p-6 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300">
                                <Quote className="w-10 h-10 text-violet-500 mb-6" />
                                <p className="text-slate-400 italic mb-3">
                                    "{testimonial.content}"
                                </p>
                                <div className="flex gap-1 mb-3">
                                    ★ ★ ★ ★ ★
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-slate-400 text-sm">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Testimonials;