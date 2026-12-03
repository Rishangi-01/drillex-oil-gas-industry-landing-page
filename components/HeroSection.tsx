
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Pickaxe,
  Network,
  Factory,
} from "lucide-react";
import { heroSectionData } from "@/data";

const heroIcons = { Pickaxe, Network, Factory };

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[650px] h-[calc(100svh-105px)] max-h-[850px] w-full overflow-hidden bg-[#071b30] scroll-mt-24"
    >
      {/* Offshore Background Image */}
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src={heroSectionData.backgroundImage}
          alt={heroSectionData.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark Navy Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06182bb8] via-[lab(12 -1.03 -18.41 / 0)] via-[38%] to-[#0b2038]/10" />

      {/* Additional Left Shadow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#071b30]/10 via-transparent to-[#071b30]/40" />

      {/* Orange Top Corner Design */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute top-0 left-0 w-[95px] sm:w-[125px] h-[115px] sm:h-[145px] bg-[#f4770b]"
        style={{
          clipPath: "polygon(0 0, 80% 0, 0 70%)",
        }}
      />

      {/* Decorative Navy Shape */}
      <div
        className="absolute top-0 left-0 w-[320px] h-full -z-[5] opacity-30 pointer-events-none"
        style={{
          background:
            "linear-gradient(125deg, transparent 30%, rgba(255,255,255,0.06) 30.2%, transparent 65%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto h-full flex items-center px-5 sm:px-8 lg:px-10 py-24 sm:py-28">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[650px] text-white"
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 mb-7 sm:mb-8"
          >
            <span className="w-8 sm:w-9 h-[4px] bg-[#ff790b]" />

            <span className="text-[11px] sm:text-sm tracking-[0.25em] sm:tracking-[0.32em] uppercase font-semibold text-gray-200">
              {heroSectionData.eyebrow}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-[39px] sm:text-5xl md:text-[58px] lg:text-[62px] xl:text-[68px] font-bold leading-[1.08] tracking-[-0.045em]"
          >
            {heroSectionData.titleFirstLine}
            {heroSectionData.titleSecondLine}

            <br />

            <span className="text-[#ff790b]">
              {heroSectionData.highlight}
            </span>{" "}

            <span className="text-white">
              {heroSectionData.titleLast}
            </span>
          </motion.h1>

          {/* Orange Divider */}
          <motion.div
            variants={itemVariants}
            className="mt-7 mb-5 w-[95px] h-[4px] bg-[#ff790b] rounded-full"
          />

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-[520px] text-[15px] sm:text-lg leading-[1.7] text-gray-200 font-normal"
          >
            {heroSectionData.description}
          </motion.p>

          {/* Service Highlights */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-stretch mt-12 sm:mt-14 max-w-[590px]"
          >
            {heroSectionData.highlights.map((service, index) => {
              const Icon = heroIcons[service.icon as keyof typeof heroIcons];

              return (
                <motion.div
                  key={service.title}
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.3 },
                  }}
                  className={`flex items-center gap-3 sm:gap-4 py-2 pr-4 sm:pr-6 ${
                    index !== 2
                      ? "border-r border-white/40 mr-4 sm:mr-6"
                      : ""
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <Icon
                      size={31}
                      strokeWidth={1.7}
                      className="text-[#ff790b] transition-transform duration-300"
                    />

                    <p className="text-[12px] sm:text-[14px] leading-[1.35] font-semibold text-white whitespace-nowrap">
                      {service.title}
                      <br />
                      {service.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Orange Decorative Line */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "220px" }}
        transition={{ duration: 1.2, delay: 1 }}
        className="absolute bottom-0 left-0 h-[5px] bg-[#f4770b]"
      />
    </section>
  );
}
