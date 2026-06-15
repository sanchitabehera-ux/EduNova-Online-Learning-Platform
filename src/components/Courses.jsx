import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom"

import reactImg from "../assets/reactImg.jpg";
import nodejsImg from "../assets/nodejsImg.webp";
import dspyImg1 from "../assets/dspyImg1.jpg";
import pythonImg from "../assets/pythonImg.jpg";
import figmaImg from "../assets/figmaImg.webp";
import AIimg1 from "../assets/AIimg1.jpg";

function Courses() {
    const courses = [
        {
            id: 1,
            image: reactImg,
            badge: "Bestseller",
            category: "Web Development",
            title: "React.js — The Complete Guide",
            rating: 4.8,
            students: "2.4k",
            price: 5.2,
            oldPrice: 21.00,
            duration: "20h 30m"
        },
        {
            id: 2,
            image: nodejsImg,
            badge: "Popular",
            category: "Web Development",
            title: "Node.js & Express — Backend Mastery",
            rating: 4.7,
            students: "1.8k",
            price: 4.2,
            oldPrice: 19.99,
            duration: "18h 45m"
        },
        {
            id: 3,
            image: AIimg1,
            badge: "Trending",
            category: "Artificial Intelligence",
            title: "AI for Beginners — Gen AI",
            rating: 4.9,
            students: "5.2k",
            price: 6.30,
            oldPrice: 31.59,
            duration: "18h 30m"
        },
        {
            id: 4,
            image: dspyImg1,
            badge: null,
            category: "Data Science",
            title: "Data Science with Python",
            rating: 4.6,
            students: "1.6k",
            price: 7.3,
            oldPrice: 42.00,
            duration: "22h 10m"
        },
        {
            id: 5,
            image: figmaImg,
            badge: null,
            category: "Design",
            title: "UI/UX Design Fundamentals",
            rating: 4.7,
            students: "1.2k",
            price: 5.3,
            oldPrice: 13.99,
            duration: "12h 15m"
        },
        {
            id: 6,
            image: pythonImg,
            badge: null,
            category: "Programming",
            title: "Python for Beginners — From Zero To Hero",
            rating: 4.9,
            students: "3.2k",
            price: 4.2,
            oldPrice: 15.79,
            duration: "15h 20m"
        }
    ];
    const swiperRef = useRef(null);
    return (
        <div>
            <section className="py-32 px-10 max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        {/* Courses Heading */}
                        <h2 className="text-4xl font-semibold text-start mb-5">
                            Popular Courses
                        </h2>
                        {/* Courses Description */}
                        <p className="max-w-2xl text-start text-slate-400 leading-relaxed mb-5">
                            Explore our most popular courses and start your learning journey today.
                        </p>
                    </div>
                    <Link to="/courses" className="hidden md:flex items-center gap-2 text-violet-400 hover:text-violet-300 group transition duration-300 cursor-pointer">
                        View all Courses
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </Link>
                </div>
                {/* Course Cards */}
                <div className="relative">
                    <Swiper
                        modules={[Pagination]}
                        spaceBetween={24}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 1, },
                            768: { slidesPerView: 2, },
                            1024: { slidesPerView: 3, },
                            1280: { slidesPerView: 3.3 }
                        }}
                        loop={true}
                        style={{
                            paddingTop: '20px',
                            paddingBottom: '40px',
                            '--swiper-pagination-bottom': '0px',
                            '--swiper-pagination-color': '#8b5cf6',
                            '--swiper-pagination-bullet-inactive-color': '#999999',
                            '--swiper-pagination-bullet-inactive-opacity': '0.5',
                            '--swiper-pagination-bullet-size': '10px',
                        }}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                    >
                        {courses.map((course) => {
                            return (
                                <SwiperSlide
                                    key={course.title}
                                    className="bg-slate-900/30 h-auto backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden hover:border-violet-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition-all duration-300 cursor-pointer">
                                    {/* Image Section */}
                                    <div className="relative">
                                        <img
                                            src={course.image} alt={course.title}
                                            className="w-full h-56 object-cover"
                                        />
                                        {/* Course Badge */}
                                        {course.badge && (
                                            <span className="absolute top-3 left-3 px-3 py-1 rounded-full   bg-slate-500/60 backdrop-md-blur text-sm">
                                                {course.badge}
                                            </span>
                                        )}
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-5">
                                        <p className="text-sm text-slate-400 mb-2">{course.category}</p>
                                        <h3 className="text-xl font-semibold mb-3 min-h-14">
                                            {course.title}
                                        </h3>
                                        <div className="flex justify-between text-slate-400">
                                            <span>⭐ {course.rating}</span>
                                            <span>{course.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-3 mt-4">
                                            <span className="text-2xl font-semibold">${course.price}</span>
                                            <span className="line-through text-sm text-slate-400">
                                                ${course.oldPrice}
                                            </span>
                                        </div>
                                    </div>
                                </SwiperSlide>

                            );
                        })}
                    </Swiper>
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="absolute -left-10 top-1/2 -translate-y-1/2 w-10 h-10 rounded-l-full border border-slate-700 bg-slate-900/80 backdrop-blur-md hidden lg:flex items-center justify-center hover:border-violet-500 transition duration-300 cursor-pointer"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="absolute -right-10 top-1/2 -translate-y-1/2 w-10 h-10 rounded-r-full border border-slate-700 bg-slate-900/80 backdrop-blur-md hidden lg:flex items-center justify-center hover:border-violet-500 transition duration-300 cursor-pointer"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </section>
        </div>
    );
}

export default Courses;