import {
  GraduationCap,
  BarChart3,
  CirclePlay,
  Code2,
  BookOpen,
  Users,
  Star
} from "lucide-react"
import { Link } from 'react-router-dom'
import theGirl2 from "../assets/theGirl2.png"

function Hero() {
  const stats = [
    {
      icon: BookOpen,
      value: "500+",
      label: "Courses",
      iconColor: "text-violet-400",
      bgColor: "bg-violet-500/20"
    },
    {
      icon: Users,
      value: "50K+",
      label: "Happy Learners",
      iconColor: "text-green-400",
      bgColor: "bg-green-500/20"
    },
    {
      icon: Star,
      value: "100+",
      label: "Expert Instructors",
      iconColor: "text-yellow-400",
      bgColor: "bg-yellow-500/20"
    }
  ];
  return (
    <div>
      <section className="flex items-center max-w-7xl mx-auto px-4 md:px-8 py-4 mb-20 gap-10 justify-between">
        {/* Hero Text */}
        <div className=" flex flex-col flex-1 justify-between items-start gap-6 mb-4">
          {/* Badge */}
          <div className="bg-slate-800/30 border border-slate-700 rounded-full bg-linear-to-r from-violet-600 via-cyan-200 to-blue-600 bg-clip-text text-transparent text-sm py-1 px-3">
            Empowering learners worldwide
          </div>

          {/* Heading */}
          <h1 className="text-6xl font-bold">
            Learn Today,
            <br />
            <span className="bg-linear-to-r from-violet-600 via-violet-300 to-violet-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]">Lead </span>
            Tomorrow
          </h1>

          {/* Paragraph */}
          <p className="max-w-2xl text-xl text-slate-400 leading-relaxed">
            Join thousands of learners mastering in-demand skills with expert-led courses and hands-on projects.
          </p>

          {/* Buttons */}
          <div className="flex gap-5">
            <Link to="/login">
              <button className="bg-violet-600 text-white py-3 px-5 rounded-xl hover:bg-violet-700 transition duration-300 cursor-pointer">
                Get Started Free ⇨
              </button>
            </Link>
            <button
              onClick={() => document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" })}
              className="border border-slate-700 text-white py-3 px-5 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition duration-300 cursor-pointer">
              Explore Courses
            </button>
          </div>

          {/* Statistic Icons */}
          <div className="flex flex-row gap-5 md:gap-8 mt-5">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3"
                >
                  <div className={`${stat.bgColor} p-3 rounded-xl`}>
                    <Icon size={20} className={stat.iconColor} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <p className="text-sm text-slate-400">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
        {/* Hero Image */}
        <div className="hidden md:flex flex-1 justify-center items-center relative">
          <div className="absolute w-112.5 h-112.5 bg-violet-600/30 rounded-full blur-3xl"></div>
          {/* Graduation Cap */}
          <div className="absolute top-24 left-25 w-16 h-16 rounded-2xl border border-violet-500/30 bg-slate-900/60 backdrop-blur-md flex items-center justify-center text-violet-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]">
            <GraduationCap size={30} />
          </div>

          {/* Play */}
          <div className="absolute top-16 right-8 w-16 h-16 rounded-2xl border border-violet-500/30 bg-slate-900/60 backdrop-blur-md flex items-center justify-center text-violet-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]">
            <CirclePlay size={30} />
          </div>

          {/* Chart */}
          <div className="absolute top-54 right-0 w-16 h-16 rounded-2xl border border-violet-500/30 bg-slate-900/60 backdrop-blur-md flex items-center justify-center text-violet-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]">
            <BarChart3 size={30} />
          </div>

          {/* Code */}
          <div className="absolute bottom-12 left-10 w-16 h-16 rounded-2xl border border-violet-500/30 bg-slate-900/60 backdrop-blur-md flex items-center justify-center text-violet-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]">
            <Code2 size={30} />
          </div>
          <img src={theGirl2} alt="Student Learning" className="relative z-10 w-full max-w-lg" />
        </div>
      </section>
    </div>
  );
}

export default Hero;