import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div>
      <section className="flex flex-col items-center gap-7 text-center max-w-3xl mx-auto py-32">
        <h1 className="text-6xl font-bold">
          Your AI Study Partner
          <br /> for
          <span className="bg-linear-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]"> Maximum Productivity</span>
        </h1>

        <p className="max-w-2xl text-xl text-slate-400 leading-relaxed">
          Plan tasks, take notes, revise with flashcards,
          track progress, take quizzes and do much more — all in one place.
        </p>

        <div className="flex gap-5">
          <Link to="/dashboard">
            <button className="bg-violet-600 text-white py-3 px-5 rounded-xl hover:bg-violet-700 transition duration-300 cursor-pointer">
              Get Started Free ⇨
            </button>
          </Link>
          <button className="border border-slate-700 text-white py-3 px-5 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition duration-300 cursor-pointer">
            Explore Features
          </button>
        </div>
      </section>
    </div>
  );
}

export default Hero;