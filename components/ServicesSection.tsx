
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { servicesSectionData } from "@/data";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function ServicesSection() {
  return (
    <section
      id={servicesSectionData.sectionId}
      className="relative isolate w-full overflow-hidden bg-[#fafbfc] py-8 sm:py-12 lg:py-16 scroll-mt-20"
    >
      {/* Subtle background decoration */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[350px] bg-[radial-gradient(ellipse_at_top_right,rgba(16,43,75,0.07),transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[300px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(237,113,11,0.05),transparent_70%)]" />
      </div>

      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-[900px] mx-auto mb-12 sm:mb-14 lg:mb-16"
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-12 sm:w-14 h-[2px] bg-[#ed710b]" />

            <span className="text-[12px] sm:text-sm tracking-[0.3em] font-bold text-[#172d49] uppercase">
              {servicesSectionData.eyebrow}
            </span>

            <span className="w-12 sm:w-14 h-[2px] bg-[#ed710b]" />
          </div>

          {/* Main Heading */}
          <h2 className="text-[30px] sm:text-[40px] md:text-[46px] lg:text-[48px] font-extrabold leading-[1.2] tracking-tight text-[#102b4b]">
            {servicesSectionData.titleFirstPart}{" "}
            <span className="text-[#ed710b]">
              {servicesSectionData.titleHighlight}
            </span>{" "}
            {servicesSectionData.titleLastPart}
          </h2>

          {/* Description */}
          <p className="mt-4 text-[14px] sm:text-[16px] leading-[1.7] text-[#555b65] max-w-[780px] mx-auto">
            {servicesSectionData.description}
          </p>
        </motion.div>


        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.08,
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {servicesSectionData.items.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.3 },
              }}
              className="group relative flex items-center gap-3 sm:gap-3 xl:gap-4 min-h-[175px] sm:min-h-[180px] lg:min-h-[176px] xl:min-h-[185px] p-4 sm:p-4 xl:p-5 bg-white border border-[#e9ebee] rounded-[5px] shadow-[0_2px_12px_rgba(16,43,75,0.035)] hover:shadow-[0_12px_30px_rgba(16,43,75,0.10)] hover:border-[#ed710b]/40 transition-all duration-500 overflow-hidden"
            >

              {/* Subtle Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/0 via-white to-orange-50/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Service Image */}
              <div className="relative z-10 shrink-0 w-[78px] h-[95px] sm:w-[78px] lg:w-[76px] xl:w-[88px] flex items-center justify-center">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={110}
                  height={110}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                />
              </div>

              {/* Service Content */}
              <div className="relative z-10 flex-1 min-w-0">

                <h3 className="text-[16px] sm:text-[16px] xl:text-[18px] leading-[1.2] font-extrabold tracking-tight text-[#102b4b] group-hover:text-[#ed710b] transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="mt-3 text-[12px] sm:text-[12px] xl:text-[13px] leading-[1.55] text-[#4e535b]">
                  {service.description}
                </p>

              </div>

              {/* Bottom Orange Accent */}
              <span className="absolute bottom-0 left-0 -translate-x-1/2 w-0 h-[3px] rounded-t-full bg-[#ed710b] group-hover:w-[95px] transition-all duration-500" />

              {/* Hover corner accent */}
              <span className="absolute top-0 right-0 w-0 h-[3px] bg-[#ed710b] group-hover:w-12 transition-all duration-500" />

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
