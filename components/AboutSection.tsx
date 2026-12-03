
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Pickaxe,
  ShieldCheck,
  Leaf,
} from "lucide-react";
import { aboutSectionData } from "@/data";

const aboutIcons = { Pickaxe, ShieldCheck, Leaf };

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut" as const,
    },
  },
};

export default function AboutSection() {
  return (
    <section
      id={aboutSectionData.sectionId}
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16 scroll-mt-20"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 xl:gap-16 items-center">

      
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="relative w-full"
          >

      
            <motion.div
              variants={fadeUp}
              className="absolute -top-4 -left-3 sm:-top-5 sm:-left-5 w-[36%] h-[38%] border-t-[12px] border-l-[12px] border-[#ef720b] z-0"
            />

      
            <motion.div
              variants={fadeUp}
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 w-full aspect-[1.7/1] overflow-hidden"
            >
              <Image
                src={aboutSectionData.images.primary.src}
                alt={aboutSectionData.images.primary.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </motion.div>

      
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">

      
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="relative aspect-[1.25/1] overflow-hidden"
              >
                <Image
                  src={aboutSectionData.images.offshore.src}
                  alt={aboutSectionData.images.offshore.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </motion.div>

      
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="relative aspect-[1.25/1] overflow-hidden"
              >
                <Image
                  src={aboutSectionData.images.pipeline.src}
                  alt={aboutSectionData.images.pipeline.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </motion.div>
            </div>

      
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute -bottom-4 -right-3 sm:-bottom-5 sm:-right-5 w-[27%] h-[27%] border-b-[12px] border-r-[12px] border-[#ef720b] pointer-events-none z-0"
            />

          </motion.div>


      
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="relative z-10 w-full"
          >

      
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-4 sm:gap-5 mb-8 sm:mb-9"
            >
              <span className="text-[48px] sm:text-[56px] lg:text-[62px] leading-none font-extrabold tracking-tight text-[#102b4b]">
                {aboutSectionData.sectionNumber}
              </span>

              <span className="text-[#e96d0a] text-[16px] sm:text-lg font-bold uppercase tracking-[0.08em] whitespace-nowrap">
                {aboutSectionData.eyebrow}
              </span>

              <div className="h-[2px] flex-1 bg-gray-300 ml-1" />
            </motion.div>


      
            <motion.h2
              variants={fadeUp}
              className="text-[32px] sm:text-[40px] lg:text-[43px] xl:text-[48px] leading-[1.18] font-extrabold tracking-tight text-[#102b4b]"
            >
              {aboutSectionData.titleFirstLine}
              <br className="hidden xl:block" />

              <span className="text-[#e96d0a]">
                {" "}{aboutSectionData.titleHighlight}
              </span>
            </motion.h2>


      
            <motion.div
              variants={fadeUp}
              className="w-[100px] h-[5px] bg-[#ed710b] mt-6 mb-6 rounded-full"
            />


      
            <motion.p
              variants={fadeUp}
              className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.7] text-[#4d5159] font-normal"
            >
              {aboutSectionData.description}
            </motion.p>


      
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 mt-10 sm:mt-11"
            >
              {aboutSectionData.features.map((feature, index) => {
                const Icon = aboutIcons[feature.icon as keyof typeof aboutIcons];

                return (
                  <motion.div
                    key={feature.title}
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.3 }}
                    className={`flex flex-col items-center text-center px-2 sm:px-4 ${
                      index !== 0
                        ? "border-l-2 border-gray-300"
                        : ""
                    }`}
                  >

                    <Icon
                      size={55}
                      strokeWidth={1.5}
                      className="text-[#ed710b] mb-3 sm:mb-4 w-10 h-10 sm:w-[52px] sm:h-[52px]"
                    />

                    <h3 className="text-[14px] sm:text-[17px] lg:text-[19px] leading-tight font-bold text-[#102b4b]">
                      {feature.title}
                    </h3>

                    <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-tight font-bold text-[#102b4b] mt-1">
                      {feature.subtitle}
                    </p>

                  </motion.div>
                );
              })}
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
