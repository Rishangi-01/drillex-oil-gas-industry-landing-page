"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { MapPin, Phone, Mail, ChevronRight } from "lucide-react";
import { footerData } from "@/data";

const footerContactIcons = { RiMapPin2Fill: MapPin, FaPhoneAlt: Phone, MdEmail: Mail };

const footerVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative isolate w-full overflow-hidden bg-[#102039] text-white"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Navy Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102039] via-[#102039]/95 to-[lab(12 0.56 -18.57 / 0)] z-10" />

        {/* Industrial Background Image */}
        <div className="absolute right-0 bottom-0 w-full sm:w-[55%] lg:w-[48%] h-full opacity-[0.20]">
          <Image
            src={footerData.backgroundImage}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 55vw"
            className="object-cover object-bottom"
          />
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 lg:pt-[75px]">
        {/* ===================================
            FOOTER MAIN CONTENT
        ==================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.35fr] gap-9 sm:gap-10 lg:gap-7 xl:gap-10"
        >
          {/* ===================================
              COLUMN 1 - LOGO & DESCRIPTION
          ==================================== */}

          <motion.div
            variants={footerVariants}
            className="lg:pr-7 lg:border-r border-white/20"
          >
            {/* Logo */}
            <Link
              href="#home"
              aria-label={footerData.logoAriaLabel}
              className="inline-flex items-center group"
            >
              <div className="relative w-[235px] sm:w-[255px] h-[85px]">
                <Image
                  src={footerData.logo}
                  alt={footerData.logoAlt}
                  fill
                  priority={false}
                  sizes="255px"
                  className="object-contain object-left transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </Link>

            {/* Description */}
            <p className="mt-5 max-w-[310px] text-[14px] sm:text-[15px] leading-[1.7] text-[#d6deea]">
              {footerData.description}
            </p>
          </motion.div>

          {/* ===================================
              COLUMN 2 - QUICK LINKS
          ==================================== */}

          <motion.div
            variants={footerVariants}
            className="lg:pl-1 lg:pr-5 lg:border-r border-white/20"
          >
            <FooterHeading title={footerData.columns[0].title} />

            <ul className="mt-5 space-y-[13px]">
              {footerData.columns[0].items.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-3 text-[14px] sm:text-[16px] text-[#d6deea] transition-all duration-300 hover:text-[#f58220] hover:translate-x-1"
                  >
                    <ChevronRight
                      size={17}
                      className="shrink-0 text-white transition-all duration-300 group-hover:text-[#f58220] group-hover:translate-x-1"
                    />

                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ===================================
              COLUMN 3 - USEFUL LINKS
          ==================================== */}

          <motion.div
            variants={footerVariants}
            className="lg:pl-1 lg:pr-5 lg:border-r border-white/20"
          >
            <FooterHeading title={footerData.columns[1].title} />

            <ul className="mt-5 space-y-[13px]">
              {footerData.columns[1].items.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-3 text-[14px] sm:text-[16px] text-[#d6deea] transition-all duration-300 hover:text-[#f58220] hover:translate-x-1"
                  >
                    <ChevronRight
                      size={17}
                      className="shrink-0 text-white transition-all duration-300 group-hover:text-[#f58220] group-hover:translate-x-1"
                    />

                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ===================================
              COLUMN 4 - CONTACT INFORMATION
          ==================================== */}

          <motion.div variants={footerVariants} className="lg:pl-1">
            <FooterHeading title={footerData.contactTitle} />

            <div className="mt-5 space-y-4">
              {footerData.contactItems.map((item, index) => {
                const Icon = footerContactIcons[item.icon as keyof typeof footerContactIcons];
                return (
                  <a
                    key={index}
                    href={item.href}
                    target={item.label === "Address" ? "_blank" : undefined}
                    rel={item.label === "Address" ? "noopener noreferrer" : undefined}
                    className="group flex items-start gap-4 text-[14px] sm:text-[15px] text-[#d6deea] hover:text-white transition-colors duration-300"
                  >
                    <Icon
                      size={item.label === "Address" ? 23 : 22}
                      color="#f58220"
                      className="shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className={`leading-[1.55] ${item.label === "Email" ? "break-all" : ""}`}>
                      {item.lines.map((line, index) => (
                        <span key={index}>
                          {line}
                          {index < item.lines.length - 1 && <><br /></>}
                        </span>
                      ))}
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* ===================================
            FOOTER BOTTOM
        ==================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mt-12 sm:mt-14 lg:mt-[62px]"
        >
          {/* Horizontal Divider */}
          <div className="relative w-full h-[1px] bg-white/40">
            {/* Orange Highlight */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "14%" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute top-0 left-0 h-[3px] -translate-y-1/2 bg-[#f58220]"
            />
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 py-5 sm:py-6">
            <p className="text-[13px] sm:text-[15px] text-[#e0e5ee] text-center sm:text-left">
              {footerData.copyright}<a href={footerData.designedByHref} target="_blank" rel="noopener noreferrer" className="text-[#f58220] hover:underline">
                {footerData.designedBy}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

/* ===================================
   REUSABLE FOOTER HEADING
=================================== */

function FooterHeading({ title }: { title: string }) {
  return (
    <div>
      <h3 className="text-[20px] sm:text-[22px] lg:text-[23px] font-bold text-white tracking-tight">
        {title}
      </h3>

      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 58 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-3 h-[3px] rounded-full bg-[#f58220]"
      />
    </div>
  );
}
