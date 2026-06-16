import { Quote } from "lucide-react";

import Isabel from "../assets/Isabel.jpeg"
import Logan2 from "../assets/Logan2.jpeg"
import Shanaya from "../assets/Shanaya.jpeg"

function Testimonials() {
    const testimonials = [
        {
            name: "Shanaya Sharma",
            role: "Frontend Developer",
            content: "The structured learning paths made it easy to stay consistent. Within a few months, I built projects that strengthened my portfolio and boosted my confidence.",
            image: Shanaya
        },
        {
            name: "John Logan",
            role: "UI/UX Designer",
            content: "I loved the practical approach of the courses. Instead of just watching videos, I was constantly applying what I learned through real projects.",
            image: Logan2
        },
        {
            name: "Isabel Conklin",
            role: "Engineering Student",
            content: "The instructors explained complex concepts in a simple way. EduNova helped me transition from beginner to job-ready faster than I expected.",
            image: Isabel
        }
    ];
    return (
        <div>
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Testimonials Heading & Description */}
                    <div>
                        <h2 className="text-4xl font-semibold text-center mb-6">
                            What our learners say
                        </h2>
                        <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                            Thousands of students have transformed their skills, boosted their careers, and achieved their learning goals with EduNova.
                        </p>
                    </div>
                    {/* Testimonials Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.name}
                                className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:scale-105 transition duration-300">
                                <Quote className="w-10 h-10 text-violet-500 mb-6" />
                                <div className="flex gap-1 mb-3">
                                    ⭐⭐⭐⭐⭐
                                </div>
                                <p className="text-slate-400 italic mb-3">
                                    "{testimonial.content}"
                                </p>
                                <img src={testimonial.image}
                                    alt={`${testimonial.name}'s profile picture`}
                                    className="w-16 h-16 rounded-full object-cover border-2 border-violet-500 loading='lazy'"
                                />
                                <div>
                                    <h4 className="text-lg font-semibold">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-slate-400 text-sm font-medium">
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