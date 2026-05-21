import { PenTool } from "lucide-react";
import { NavLink } from "react-router-dom";

function BlogPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0B101B] text-[#EAE7DF]">
      {/* Ambient glow */}
      <div className="absolute left-[-100px] top-[10%] h-[300px] w-[300px] rounded-full bg-[#C89B63]/10 blur-[140px]" />

      <div className="absolute right-[-100px] bottom-[10%] h-[320px] w-[320px] rounded-full bg-[#6D83F2]/10 blur-[160px]" />

      <div
        className="
          relative
          mx-auto
          flex min-h-screen
          max-w-5xl
          items-center
          justify-center
          px-6
          py-32
        "
      >
        <div
          className="
            w-full
            rounded-[42px]
            border border-white/10
            bg-white/[0.03]
            px-8 py-14
            text-center
            backdrop-blur-xl
            md:px-16 md:py-20
          "
        >
          {/* Icon */}
          <div
            className="
              mx-auto mb-8
              flex h-20 w-20
              items-center justify-center
              rounded-full
              border border-[#C89B63]/20
              bg-[#C89B63]/10
            "
          >
            <PenTool
              size={34}
              className="text-[#D5B07B]"
            />
          </div>

          {/* Small label */}
          <p
            className="
              mb-4
              text-sm
              uppercase
              tracking-[0.28em]
              text-[#C89B63]
            "
          >
            Writing Space
          </p>

          {/* Heading */}
          <h1
            className="
              heading-font
              text-5xl
              leading-tight
              text-[#F3EEE5]
              md:text-6xl
            "
          >
            Thoughtful writing
            <br />
            is coming soon.
          </h1>

          {/* Description */}
          <p
            className="
              mx-auto mt-6
              max-w-2xl
              text-lg
              leading-8
              text-zinc-400
            "
          >
            I’ll be sharing thoughts on software engineering,
            system design, DevOps, AI/ML, real-world architecture,
            and lessons from building products.
          </p>

          {/* CTA */}
          <div className="mt-10">
            <NavLink
              to="/projects"
              className="
                inline-flex
                items-center
                rounded-full
                bg-gradient-to-r
                from-[#B88B4A]
                to-[#6D83F2]
                px-8 py-4
                text-white
                transition duration-300
                hover:scale-[1.03]
              "
            >
              Explore Projects Instead
            </NavLink>
          </div>
        </div>
      </div>
    </main>
  );
}

export default BlogPage;