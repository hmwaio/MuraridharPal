import { ArrowRight } from "lucide-react";

import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import profile from "../assets/profile.webp";

import { FOCUS_AREAS, PERSONAL_INFO } from "../utils/constants";

function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-bg-primary text-[#EAE7DF]">
      {/* Ambient Background */}
      <div className="absolute -left-24 -top-20 h-76 w-76 rounded-full bg-[#C89B63]/10 blur-[120px]" />

      <div className="absolute -bottom-24 -right-24 h-76 w-76 rounded-full bg-[#6D83F2]/10 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-36 md:px-10 md:pt-36">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <div
              className="
              mb-2
                  flex justify-center items-center
                  w-fit
                  gap-1.5
                  uppercase
                  rounded-full
                  border border-[#C89B63]/20
                  bg-[#C89B63]/10
                  px-4 py-2
                  text-sm
                  text-[#D6C2A1]
                "
            >
              <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
              <p>{PERSONAL_INFO.availability}</p>
            </div>
            {/* Badge */}
            <div
              className="
                uppercase
                mb-8 inline-flex
                items-center gap-2
                rounded-full
                border border-[#C89B63]/20
                bg-[#C89B63]/10
                px-5 py-3
                text-xs
                md:text-sm
                tracking-[0.15em]
                text-[#D9C3A0]
                backdrop-blur-md
              "
            >
              {PERSONAL_INFO.role} • {PERSONAL_INFO.location}
            </div>

            {/* Heading */}
            <h1
              className="
                heading-font
                text-5xl
                leading-[0.92]
                tracking-tight
                text-[#F3EEE5]
                md:text-7xl
              "
            >
              Building thoughtful
              <span className="text-[#C89B63]"> digital systems</span>
              <br />
              for the modern web.
            </h1>

            {/* Bio */}
            <p
              className="
                mt-8
                max-w-2xl
                text-lg
                leading-8
                text-zinc-400
              "
            >
              Hi, I’m{" "}
              <span className="text-[#EAE7DF]">{PERSONAL_INFO.name}</span> —
              focused on building scalable systems across web development,
              AI/ML, cloud infrastructure, DevOps, and real-time applications.
            </p>

            {/* Focus Areas */}
            <div className="mt-10 flex flex-wrap gap-3">
              {FOCUS_AREAS.map((item) => (
                <div
                  key={item}
                  className="
                      rounded-full
                      border border-white/10
                      bg-white/4
                      px-4 py-2
                      text-sm
                      text-zinc-300
                      transition duration-300
                      hover:border-[#C89B63]/20
                    "
                >
                  {item}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-4">
              <NavLink
                to="/projects"
                className="
                  group
                  flex items-center gap-2
                  rounded-full
                  bg-[#C89B63]
                  px-7 py-4
                  text-bg-primary
                  transition duration-300
                  hover:scale-[1.02]
                "
              >
                View Projects
                <ArrowRight
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                  size={18}
                />
              </NavLink>

              <NavLink
                to="/about"
                className="
                  rounded-full
                  border border-white/10
                  bg-white/4
                  px-7 py-4
                  text-[#EAE7DF]
                  transition duration-300
                  hover:bg-white/8
                "
              >
                About Me
              </NavLink>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 scale-105 rounded-[48px] bg-[#C89B63]/10 blur-[80px]" />

              {/* Outer Frame */}
              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[42px]
                  border border-[#C89B63]/20
                  bg-linear-to-br
                  from-[#1A202C]
                  to-[#131720]
                  p-3
                  shadow-[0_20px_80px_rgba(0,0,0,0.35)]
                "
              >
                {/* Inner Frame */}
                <div
                  className="
                    overflow-hidden
                    rounded-[34px]
                    border border-white/10
                  "
                >
                  <img
                    src={profile}
                    alt="Murari"
                    draggable="false"
                    className="
                    select-none
                      pointer-events-none
                      sm:w-68 lg:w-84
                      rounded-[28px]
                      object-cover
                      w-[320px]
                      transition duration-700
                      hover:scale-105
                      md:w-86
                    "
                  />
                </div>
              </div>

              {/* Floating Accent */}
              <div
                className="
                  absolute
                  -bottom-6
                  -left-6
                  rounded-3xl
                  border border-white/10
                  bg-[#151B26]
                  px-6 py-4
                  backdrop-blur-md
                "
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#C89B63]">
                  CURRENT FOCUS
                </p>

                <p className="mt-1 text-sm text-zinc-300">
                  {PERSONAL_INFO.profileTagline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
