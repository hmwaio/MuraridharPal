import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react";
import { useState } from "react";
import { FaDiscord, FaRedditAlien } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FOCUS_AREAS, PERSONAL_INFO, SOCIAL_LINKS } from "../utils/constants";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSendMessage = () => {
    const subject = encodeURIComponent(
      `Portfolio Contact — ${formData.name || "New Message"}`,
    );

    const body = encodeURIComponent(`
Name: ${formData.name}

Email: ${formData.email}

Message:
${formData.message}
    `);

    window.location.href = `mailto:${SOCIAL_LINKS.mail}?subject=${subject}&body=${body}`;
  };

  const socials = [
    {
      label: "GitHub",
      icon: Github,
      link: SOCIAL_LINKS.github,
    },
    {
      label: "LinkedIn",
      icon: Linkedin,
      link: SOCIAL_LINKS.linkedin,
    },
    {
      label: "X / Twitter",
      icon: RiTwitterXFill,
      link: SOCIAL_LINKS.x,
    },
    {
      label: "Instagram",
      icon: Instagram,
      link: SOCIAL_LINKS.instagram,
    },
    {
      label: "Discord",
      icon: FaDiscord,
      link: SOCIAL_LINKS.discord,
    },
    {
      label: "Reddit",
      icon: FaRedditAlien,
      link: SOCIAL_LINKS.reddit,
    },
  ];

  return (
    <main className="relative overflow-hidden bg-[#0B101B] text-[#EAE7DF]">
      {/* Ambient Glow */}
      <div className="absolute -left-20 top-[10%] h-60 w-60 rounded-full bg-[#C89B63]/10 blur-[140px]" />

      <div className="absolute -right-24 top-[40%] h-64 w-[320px] rounded-full bg-[#6D83F2]/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-36 md:px-10">
        {/* Top Text */}
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#C89B63]">
            Get In Touch
          </p>

          <h1 className="heading-font text-5xl leading-tight text-[#F3EEE5] md:text-6xl">
            Have an idea, opportunity,
            <br />
            or something interesting?
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            Whether it's software engineering, real-time systems, DevOps, AI/ML,
            or collaborations — feel free to reach out.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Message Card */}
          <div
            className="
              rounded-4xl
              border border-white/10
              bg-white/3
              p-8 md:p-10
              backdrop-blur-xl
            "
          >
            <div className="mb-8">
              <h2 className="heading-font text-4xl text-[#F3EEE5]">
                Send a Message
              </h2>

              <p className="mt-3 text-zinc-400">
                Drop a message directly from here.
              </p>
            </div>

            <div className="space-y-6">
              {/* Name */}
              <div>
                <label className="mb-3 block text-sm tracking-[0.12em] text-zinc-400 uppercase">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="
                    w-full rounded-[24px]
                    border border-white/10
                    bg-white/3
                    px-5 py-4
                    outline-none
                    transition-all duration-300
                    placeholder:text-zinc-500
                    focus:border-[#C89B63]/50
                    focus:bg-white/4
                  "
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-3 block text-sm tracking-[0.12em] text-zinc-400 uppercase">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="
                    w-full rounded-[24px]
                    border border-white/10
                    bg-white/3
                    px-5 py-4
                    outline-none
                    transition-all duration-300
                    placeholder:text-zinc-500
                    focus:border-[#6D83F2]/50
                  "
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-3 block text-sm tracking-[0.12em] text-zinc-400 uppercase">
                  Message
                </label>

                <textarea
                  rows={7}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, role, project, or anything interesting..."
                  className="
                    w-full resize-none rounded-[28px]
                    border border-white/10
                    bg-white/3
                    px-5 py-5
                    outline-none
                    transition-all duration-300
                    placeholder:text-zinc-500
                    focus:border-[#C89B63]/50
                  "
                />
              </div>

              {/* Button */}
              <button
                onClick={handleSendMessage}
                className="
                  group mt-2
                  inline-flex items-center gap-3
                  rounded-full
                  bg-linear-to-r
                  from-[#B88B4A]
                  to-[#6D83F2]
                  px-8 py-4
                  text-white
                  transition-all duration-300
                  hover:scale-[1.02]
                "
              >
                Send Message
                <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-8">
            {/* Status Card */}
            <div
              className="
                rounded-[36px]
                border border-white/10
                bg-white/3
                p-8
                backdrop-blur-xl
              "
            >
              <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C89B63]">
                Availability
              </p>

              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

                <p className="text-lg text-[#EAE7DF]">
                  {PERSONAL_INFO.availability}
                </p>
              </div>

              <p className="mt-5 text-zinc-400">
                Based in {PERSONAL_INFO.location}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {FOCUS_AREAS.map((item) => (
                  <span
                    key={item}
                    className="
                      rounded-full
                      border border-white/10
                      bg-white/4
                      px-4 py-2
                      text-sm text-zinc-300
                    "
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div
              className="
                rounded-[36px]
                border border-white/10
                bg-white/3
                p-8
                backdrop-blur-xl
              "
            >
              <p className="mb-6 text-sm uppercase tracking-[0.25em] text-[#C89B63]">
                Connect
              </p>

              <div className="grid grid-cols-2 gap-4">
                {socials.map(({ icon: Icon, link, label }) =>
                  link ? (
                    <a
                      key={label}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        group flex items-center
                        gap-3 rounded-[22px]
                        border border-white/10
                        bg-white/3
                        p-4
                        transition-all duration-300
                        hover:-translate-y-1
                        hover:border-[#C89B63]/30
                        hover:bg-[#C89B63]/10
                      "
                    >
                      <Icon className="text-[20px] text-zinc-300" />

                      <span className="text-sm text-zinc-300">{label}</span>
                    </a>
                  ) : null,
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContactPage;
