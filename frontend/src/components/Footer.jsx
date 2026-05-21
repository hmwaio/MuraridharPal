import {
  Code2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Terminal,
  Trophy,
} from "lucide-react";
import { FaDiscord, FaRedditAlien } from "react-icons/fa";

import { PERSONAL_INFO, SOCIAL_LINKS } from "../utils/constants";

function Footer() {
  const socials = [
    {
      icon: Mail,
      link: `mailto:${SOCIAL_LINKS.mail}`,
      label: "Mail",
    },
    {
      icon: Github,
      link: SOCIAL_LINKS.github,
      label: "GitHub",
    },
    {
      icon: Linkedin,
      link: SOCIAL_LINKS.linkedin,
      label: "LinkedIn",
    },
    {
      icon: Trophy,
      link: SOCIAL_LINKS.leetcode,
      label: "LeetCode",
    },
    {
      icon: Code2,
      link: SOCIAL_LINKS.codechef,
      label: "CodeChef",
    },
    {
      icon: Terminal,
      link: SOCIAL_LINKS.codeforces,
      label: "Codeforces",
    },
    {
      icon: Instagram,
      link: SOCIAL_LINKS.instagram,
      label: "Instagram",
    },
    {
      icon: FaDiscord,
      link: SOCIAL_LINKS.discord,
      label: "Discord",
    },
    {
      icon: FaRedditAlien,
      link: SOCIAL_LINKS.reddit,
      label: "Reddit",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0D111C] text-[#EAE7DF]">
      {/* Ambient glow */}
      <div className="absolute -left-24 top-0 h-60 w-60 rounded-full bg-[#C89B63]/10 blur-[120px]" />

      <div className="absolute -bottom-24 -right-24 h-64 w-[320px] rounded-full bg-[#6D83F2]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-5 md:px-10">
        {/* Top section */}
        <div
          className="
            rounded-[36px]
            border border-white/10
            bg-white/3
            p-8 md:p-12
            backdrop-blur-xl
          "
        >
          <div
            className="
              flex flex-col
              gap-10
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            {/* Left */}
            <div className="max-w-2xl">
              <p
                className="
                  text-sm
                  uppercase
                  tracking-[0.25em]
                  text-[#C89B63]
                "
              >
                Let's Build Something Great
              </p>
            </div>

            {/* Right */}
            <div className="flex flex-col gap-4">
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
                Based In
              </p>

              <h3 className="text-2xl text-[#EAE7DF]">
                {PERSONAL_INFO.location}
              </h3>

              <div
                className="
                  flex justify-center items-center
                  w-fit
                  gap-1.5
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
            </div>
          </div>
          {/* Socials */}
          <div className="mt-10 md:mt-0">
            <p
              className="
                mb-6
                text-sm
                uppercase
                tracking-[0.18em]
                text-zinc-500
              "
            >
              Connect
            </p>

            <div className="flex flex-wrap gap-4">
              {socials.map(({ icon: Icon, link, label }) =>
                link ? (
                  <a
                    key={label}
                    href={link}
                    target={link.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={label}
                    className="
                        group
                        flex h-14 w-14
                        items-center
                        justify-center
                        rounded-2xl
                        border border-white/10
                        bg-white/4
                        backdrop-blur-md
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:border-[#C89B63]/30
                        hover:bg-[#C89B63]/10
                      "
                  >
                    <Icon
                      // size={20}
                      className="
                      h-5 w-5
                          text-zinc-400
                          transition
                          duration-300
                          group-hover:text-[#E7C79A]
                        "
                    />
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            mt-5
            flex flex-col
            gap-3
            border-t border-white/10
            pt-4
            text-sm text-zinc-500
            items-center
            justify-center
          "
        >
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Crafted with
            React & curiosity.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
