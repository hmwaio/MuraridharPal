import { List, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../utils/constants";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed left-0 right-0 top-4 z-50 px-4">
        <div
          className={`
            mx-auto
            max-w-7xl
            rounded-[28px]
            border
            transition-all
            duration-300
            ${
              isScrolled
                ? `
                  border-[#2E3A67]/10
                  bg-[#F5EFE2]/80
                  backdrop-blur-md
                  shadow-[0_8px_30px_rgba(0,0,0,0.08)]
                `
                : `
                  border-transparent
                  bg-transparent
                `
            }
          `}
        >
          <div className="flex h-[78px] items-center justify-between px-6">
            {/* Logo */}
            <NavLink to="/" className="group flex items-center">
              <div
                className="
                  flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/8 backdrop-blur-md transition duration-300 group-hover:scale-[1.03]
                "
              >
                <span
                  className={`
                    ${
                      isScrolled
                        ? `logo-font
                    text-[28px]
                    font-semibold
                    tracking-tight
                    text-[#db6d07]
                `
                        : `
                  logo-font
                    text-[28px]
                    font-semibold
                    tracking-tight
                    text-[#dd9d44]
                `
                    }
                `}
                >
                  MP
                </span>
              </div>
            </NavLink>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-10 md:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `
                      relative
                      text-[15px]
                      uppercase
                      tracking-[0.12em]
                      transition-all
                      duration-300
                      ${
                        isScrolled
                          ? isActive
                            ? "text-[#2E3A67]"
                            : "text-[#5F6788] hover:text-[#2E3A67]"
                          : isActive
                            ? "text-[#E7C79A]"
                            : "text-[#f0d4b4] hover:text-[#d9b98f]"
                      }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}

                      <span
                        className={`
                            absolute
                            -bottom-2
                            left-1/2
                            h-[2px]
                            -translate-x-1/2
                            rounded-full
                            bg-[#C47A3C]
                            transition-all
                            duration-300
                            ${isActive ? "w-8" : "w-0"}
                          `}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Resume CTA */}
            <NavLink
              to="/about"
              className="
                hidden
                items-center
                rounded-full
                bg-[#2E3A67]
                px-6
                py-3
                text-sm
                font-medium
                text-white
                transition
                duration-300
                hover:scale-[1.02]
                hover:bg-[#39457A]
                md:flex
              "
            >
              View CV
            </NavLink>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`
                transition-colors
                md:hidden
                ${isScrolled ? "text-[#2E3A67]" : "text-[#E7C79A]"}
              `}
            >
              {isMenuOpen ? <X size={28} /> : <List size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`
          fixed
          left-4
          right-4
          top-[92px]
          z-40
          transition-all
          duration-300
          md:hidden
          ${
            isMenuOpen
              ? `
                translate-y-0
                opacity-100
              `
              : `
                pointer-events-none
                -translate-y-4
                opacity-0
              `
          }
        `}
      >
        <div
          className="
            rounded-[32px]
            border
            border-[#2E3A67]/10
            bg-[#F5EFE2]/95
            px-8
            py-8
            backdrop-blur-md
            shadow-[0_20px_60px_rgba(0,0,0,0.12)]
          "
        >
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `
                    text-[18px]
                    uppercase
                    tracking-[0.08em]
                    transition
                    duration-300
                    ${
                      isActive
                        ? "text-[#2E3A67]"
                        : "text-[#4B4B45] hover:text-[#2E3A67]"
                    }
                  `
                }
              >
                {link.label}
              </NavLink>
            ))}

            <NavLink
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="
                mt-2
                rounded-full
                bg-[#2E3A67]
                px-5
                py-4
                text-center
                text-white
                transition
                duration-300
                hover:bg-[#39457A]
              "
            >
              View CV
            </NavLink>
          </nav>
        </div>
      </div>
    </>
  );
}

export default Navbar;
