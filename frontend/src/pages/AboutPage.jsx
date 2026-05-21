import { motion } from "framer-motion";
import {
  Briefcase,
  Clock3,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";

import {
  CURRENTLY_WORKING,
  EDUCATION,
  EXPERIENCE,
  FOCUS_AREAS,
  JOURNEY,
  PERSONAL_INFO,
  SOCIAL_LINKS,
} from "../utils/constants";

import {
  FaDiscord,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaReddit,
  FaXTwitter,
} from "react-icons/fa6";

import { SiCodechef, SiCodeforces, SiLeetcode } from "react-icons/si";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.55,
      ease: "easeOut",
    },
  }),
};

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedin,
  leetcode: SiLeetcode,
  codechef: SiCodechef,
  codeforces: SiCodeforces,
  x: FaXTwitter,
  instagram: FaInstagram,
  discord: FaDiscord,
  reddit: FaReddit,
};

function AboutPage() {
  const filteredSocials = Object.entries(SOCIAL_LINKS).filter(
    ([, link]) => link,
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-bg-primary text-[#EAE7DF]">
      {/* Ambient Glow */}
      <div className="absolute top-0 -left-20 h-70 w-70 rounded-full bg-[#8FA5FF]/10 blur-[120px]" />

      <div className="absolute bottom-0 -right-20 h-70 w-70 rounded-full bg-[#C89B63]/10 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pt-36 pb-24 md:px-10">
        {/* HERO */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-20"
        >
          <div className="mb-5 flex items-center gap-3 text-[#C89B63]">
            <Sparkles size={18} strokeWidth={1.8} />
            <span className="text-sm tracking-[0.22em] uppercase">
              About Me
            </span>
          </div>

          <h1 className="heading-font max-w-4xl text-5xl leading-[0.95] font-semibold md:text-7xl">
            Building thoughtful
            <span className="text-[#C89B63]"> digital systems</span>
            <br />
            with engineering & craftsmanship.
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
            {PERSONAL_INFO.bio}
          </p>

          {/* Meta */}
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-zinc-400">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <MapPin size={16} />
              {PERSONAL_INFO.location}
            </div>

            <div className="text-green-500 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <Clock3 size={16} />
              {PERSONAL_INFO.availability}
            </div>
          </div>

          {/* Resume Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={PERSONAL_INFO.resumeViewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-[#C89B63] px-6 py-4 text-bg-primary transition-all duration-300 hover:scale-[1.02]"
            >
              View Resume
              <ExternalLink
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href={PERSONAL_INFO.resumeDownloadLink}
              download
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-4 transition-all duration-300 hover:bg-white/10"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>
        </motion.div>

        {/* GRID */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Focus Areas */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h2 className="heading-font mb-6 text-4xl">Focus Areas</h2>

            <div className="flex flex-wrap gap-3">
              {FOCUS_AREAS.map((skill) => (
                <div
                  key={skill}
                  className="rounded-full border border-[#C89B63]/20 bg-[#C89B63]/10 px-4 py-3 text-sm text-[#EAE7DF]"
                >
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Currently Working */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h2 className="heading-font mb-6 text-4xl">Currently Working On</h2>

            <div className="space-y-4">
              {CURRENTLY_WORKING.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 text-zinc-300"
                >
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#C89B63]" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* EXPERIENCE */}
        <section className="mt-20">
          <h2 className="heading-font mb-8 text-5xl">Experience</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {EXPERIENCE.map((exp, index) => (
              <motion.div
                key={exp.title}
                custom={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-[32px] border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/8"
              >
                <Briefcase className="mb-5 text-[#C89B63]" size={24} />

                <h3 className="heading-font text-3xl">{exp.title}</h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* JOURNEY */}
        <section className="mt-24">
          <h2 className="heading-font mb-10 text-5xl">Journey</h2>

          <div className="relative border-l border-white/10 pl-8">
            {JOURNEY.map((item) => (
              <div key={item.year} className="relative mb-10">
                <div className="absolute left-[-38px] top-2 h-4 w-4 rounded-full bg-[#C89B63]" />

                <div className="text-sm text-[#C89B63]">{item.year}</div>

                <h3 className="mt-1 text-xl font-medium">{item.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="mt-24">
          <h2 className="heading-font mb-8 text-5xl">Education</h2>

          <div className="grid gap-6">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-[32px] border border-white/10 bg-white/5 p-8"
              >
                <div className="flex items-start gap-4">
                  <GraduationCap className="mt-1 text-[#C89B63]" size={24} />

                  <div>
                    <h3 className="text-xl font-semibold">{edu.degree}</h3>

                    <p className="mt-2 text-zinc-400">{edu.institution}</p>

                    <p className="mt-1 text-sm text-[#C89B63]">
                      {edu.duration}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SOCIALS */}
        <section className="mt-24">
          <h2 className="heading-font mb-8 text-5xl">Find Me Online</h2>

          <div className="flex flex-wrap gap-4">
            {filteredSocials.map(([platform, link]) => {
              const Icon = SOCIAL_ICON_MAP[platform];

              return (
                <a
                  key={platform}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-4 capitalize transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  {Icon && <Icon size={20} />}

                  {platform}
                </a>
              );
            })}
          </div>
        </section>
      </section>
    </main>
  );
}

export default AboutPage;
