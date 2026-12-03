"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navbarData } from "@/data";

const navLinks = navbarData.navigation.map((item) => ({
  name: item.label,
  href: item.href,
}));

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sticky navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Automatic active section detection
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Smooth scrolling
  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    // Allow normal navigation for external and page links
    if (!href.startsWith("#")) {
      setMenuOpen(false);
      return;
    }

    e.preventDefault();

    const target = document.getElementById(href.slice(1));

    if (!target) return;

    // Close mobile menu first
    setMenuOpen(false);

    // Update active navigation
    setActiveSection(href.slice(1));

    // Wait for mobile menu closing animation
    setTimeout(
      () => {
        const header = document.getElementById("main-navbar");
        const headerHeight = header?.offsetHeight || 90;

        const targetPosition =
          target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: "smooth",
        });

        window.history.replaceState(null, "", href);
      },
      menuOpen ? 400 : 0,
    );
  };

  return (
    <motion.header
      id="main-navbar"
      initial={{ opacity: 0, y: -35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-[0_5px_30px_rgba(0,0,0,0.08)]"
          : "bg-white"
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between min-h-[90px] lg:min-h-[105px]">
          {/* Logo */}
          <Link
            href="#home"
            onClick={(e) => handleNavigation(e, "#home")}
            className="flex items-center shrink-0"
            aria-label={navbarData.ariaLabel}
          >
            <Image
              src={navbarData.logo}
              alt={navbarData.logoAlt}
              width={300}
              height={96}
              priority
              className="w-[190px] sm:w-[230px] lg:w-[285px] h-auto object-contain"
            />
          </Link>

          {/* Desktop Divider */}
          <div className="hidden lg:block w-[2px] h-12 bg-gray-300/90 mx-8 xl:mx-10" />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex flex-1 items-center justify-between gap-3">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.href.slice(1);

              return (
                <motion.a
                  key={index}
                  href={link.href}
                  onClick={(e) => handleNavigation(e, link.href)}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1 + index * 0.07,
                  }}
                  className={`relative py-3 text-[15px] xl:text-[16px] font-semibold whitespace-nowrap transition-colors duration-300 ${
                    isActive
                      ? "text-[#ed680d]"
                      : "text-[#151c2b] hover:text-[#ed680d]"
                  }`}
                >
                  {link.name}

                  {/* Active underline */}
                  <motion.span
                    className="absolute bottom-0 left-0 h-[3px] rounded-full bg-[#ed680d]"
                    initial={false}
                    animate={{
                      width: isActive ? "100%" : "0%",
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeInOut",
                    }}
                  />
                </motion.a>
              );
            })}
          </nav>

          {/* Contact Button */}
          <Link
            href={navbarData.contactButton.href}
            onClick={(e) => handleNavigation(e, navbarData.contactButton.href)}
            className="hidden lg:flex items-center justify-center gap-2.5 ml-7 xl:ml-9 px-5 xl:px-6 py-3.5 rounded-xl bg-[#ed680d] text-white font-semibold text-[15px] whitespace-nowrap shadow-md shadow-orange-500/20 hover:bg-[#d95700] hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            <Phone size={17} fill="white" />
            {navbarData.contactButton.label}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl bg-[#fff3e9] text-[#ed680d] hover:bg-[#ed680d] hover:text-white transition-all duration-300"
            aria-label={
              menuOpen
                ? navbarData.closeMenuAriaLabel
                : navbarData.openMenuAriaLabel
            }
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {menuOpen ? <X size={25} /> : <Menu size={25} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 w-full lg:hidden overflow-hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <nav className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5 flex flex-col">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.href.slice(1);

                return (
                  <motion.a
                    key={index}
                    href={link.href}
                    onClick={(e) => handleNavigation(e, link.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.05,
                    }}
                    className={`flex items-center justify-between py-3.5 px-3 rounded-lg border-b border-gray-100 text-[15px] font-semibold transition-all duration-300 ${
                      isActive
                        ? "text-[#ed680d] bg-orange-50"
                        : "text-[#151c2b] hover:text-[#ed680d] hover:bg-orange-50"
                    }`}
                  >
                    {link.name}

                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#ed680d]" />
                    )}
                  </motion.a>
                );
              })}

              {/* Mobile Contact Button */}
              <Link
                href={navbarData.contactButton.href}
                onClick={(e) =>
                  handleNavigation(e, navbarData.contactButton.href)
                }
                className="flex items-center justify-center gap-2 mt-5 py-3.5 rounded-xl bg-[#ed680d] text-white font-semibold hover:bg-[#d95700] transition-all duration-300"
              >
                <Phone size={18} />
                {navbarData.contactButton.label}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
