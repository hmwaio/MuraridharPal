import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  Monitor,
  Smartphone,
} from "lucide-react";

function ProjectCard({
  title,
  image,
  description,
  githubLink,
  liveLink,
  tech = [],
  category,
  year,
  status,
  platform = [],
  gradient,
  accent,
}) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className="
        group
        relative
        overflow-hidden
        rounded-[38px]
      "
    >
      {/* Outer Gradient Border */}
      <div
        className="absolute inset-0 opacity-70 blur-3xl transition duration-700 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${gradient})`,
        }}
      />

      {/* Card */}
      <div
        className="
          relative
          z-10
          h-full
          rounded-[38px]
          border border-white/10
          bg-[#141A23]/95
          backdrop-blur-xl
          overflow-hidden
        "
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              group-hover:scale-105
            "
          />

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(to top, #141A23, transparent, ${accent}20)`,
            }}
          />

          {/* Top badges */}
          <div className="absolute left-5 top-5 flex gap-3">
            <div
              className="rounded-full px-4 py-2 text-xs font-medium backdrop-blur-md"
              style={{
                background: `${accent}25`,
                border: `1px solid ${accent}40`,
                color: accent,
              }}
            >
              {status}
            </div>

            <div className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs text-zinc-300 backdrop-blur-md">
              {year}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Category */}
          <div
            className="mb-3 text-sm tracking-[0.2em] uppercase"
            style={{
              color: accent,
            }}
          >
            {category}
          </div>

          {/* Title */}
          <h3 className="heading-font text-[2rem] leading-tight text-[#F4EEE3]">
            {title}
          </h3>

          {/* Platform */}
          <div className="mt-4 flex flex-wrap gap-2">
            {platform.includes("Web") && (
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-zinc-300">
                <Monitor size={14} />
                Web
              </div>
            )}

            {platform.includes("Mobile") && (
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-zinc-300">
                <Smartphone size={14} />
                Mobile
              </div>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 text-[15px] leading-8 text-zinc-400">
            {description}
          </p>

          {/* Tech */}
          <div className="mt-8 flex flex-wrap gap-3">
            {tech.map((item) => (
              <span
                key={item}
                className="
                  rounded-full
                  border
                  px-4
                  py-2
                  text-sm
                  transition
                  duration-300
                "
                style={{
                  borderColor: `${accent}30`,
                  background: `${accent}10`,
                  color: "#EAE7DF",
                }}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div
            className="my-8 h-px"
            style={{
              background: `linear-gradient(to right, ${accent}40, transparent)`,
            }}
          />

          {/* Buttons */}
          <div className="flex gap-4">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                rounded-full
                border border-white/10
                bg-white/3
                px-5 py-3
                text-sm text-zinc-300
                transition-all duration-300
                hover:bg-white/6
              "
            >
              <Github size={18} />
              GitHub
            </a>

            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center gap-2
                  rounded-full
                  px-5 py-3
                  text-sm font-medium
                  transition-transform duration-300
                  hover:scale-[1.03]
                "
                style={{
                  background: accent,
                  color: "#111827",
                }}
              >
                <ExternalLink size={18} />
                Live Preview
              </a>
            )}
          </div>
        </div>

        {/* Luxury Corner Glow */}
        <div
          className="
            absolute
            -right-16
            -top-16
            h-44
            w-44
            rounded-full
            blur-[80px]
            opacity-20
            transition
            duration-700
            group-hover:opacity-40
          "
          style={{
            background: accent,
          }}
        />
      </div>
    </motion.article>
  );
}

export default ProjectCard;