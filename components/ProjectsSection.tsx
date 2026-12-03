"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import { projectsSectionData } from "@/data";

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function ProjectsSection() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const projects = projectsSectionData.items;
  const sliderProjects = [...projects, ...projects];

  return (
    <section
      id={projectsSectionData.sectionId}
      className="relative isolate w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16 scroll-mt-20"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 -z-10 w-[350px] h-[350px] bg-[radial-gradient(circle,rgba(237,113,11,0.045),transparent_70%)] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="text-center max-w-[1000px] mx-auto mb-12 sm:mb-14"
        >
          {/* Eyebrow */}
          <motion.div
            variants={headingVariants}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <span className="w-12 sm:w-[75px] h-[2px] bg-[#ed710b]" />

            <span className="text-[#102b4b] text-[12px] sm:text-[15px] font-bold tracking-[0.35em] uppercase">
              {projectsSectionData.eyebrow}
            </span>

            <span className="w-12 sm:w-[75px] h-[2px] bg-[#ed710b]" />
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            variants={headingVariants}
            className="text-[30px] sm:text-[40px] md:text-[46px] lg:text-[48px] font-extrabold leading-[1.2] tracking-tight text-[#102b4b]"
          >
            {projectsSectionData.titleFirstPart}{" "}
            <span className="text-[#ed710b]">{projectsSectionData.titleHighlight}</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={headingVariants}
            className="mt-4 max-w-[780px] mx-auto text-[14px] sm:text-[16px] leading-[1.7] text-[#555b65]"
          >
            {projectsSectionData.description}
          </motion.p>
        </motion.div>

        {/* Projects Slider */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {mounted && <Swiper
            modules={[Autoplay, Pagination]}
            onSwiper={setSwiperInstance}
            onSlideChange={(swiper) =>
              setActiveIndex(swiper.realIndex % projects.length)
            }
            slidesPerView={1}
            slidesPerGroup={1}
            spaceBetween={18}
            loop={true}
            speed={1000}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
              stopOnLastSlide: false,
              waitForTransition: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 16,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 18,
              },
            }}
            className="!pb-4"
          >
            {sliderProjects.map((project, index) => (
              <SwiperSlide key={`${project.id}-${index}`}>
                <motion.article
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.35 }}
                  className="group relative h-full overflow-hidden rounded-[9px] bg-white border border-[#e8e8e8] shadow-[0_3px_10px_rgba(0,0,0,0.10)] hover:shadow-[0_15px_35px_rgba(16,43,75,0.16)] transition-shadow duration-500"
                >
                  {/* Project Image */}
                  <div className="relative w-full aspect-[1.32/1] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={index < 2}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061b32]/35 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Orange Top Right Corner */}
                    <div
                      className="absolute top-0 right-0 w-[38px] h-[38px] bg-[#ed710b] transition-all duration-500 group-hover:w-[55px] group-hover:h-[55px]"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                      }}
                    />

                    {/* Project Number */}
                    <span className="absolute top-3 right-3 text-white text-[11px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.id}
                    </span>
                  </div>

                  {/* Project Content */}
                  <div className="relative flex items-center min-h-[76px] sm:min-h-[78px] px-4 py-3 sm:px-5">
                    {/* Orange Vertical Line */}
                    <span className="absolute left-5 top-3 bottom-3 w-[5px] rounded-full bg-[#ed710b] group-hover:scale-y-110 transition-transform duration-300" />

                    <div className="pl-4 min-w-0">
                      <h3 className="text-[16px] sm:text-[17px] lg:text-[16px] xl:text-[18px] font-extrabold leading-tight text-[#102b4b] group-hover:text-[#ed710b] transition-colors duration-300">
                        {project.title}
                      </h3>

                      <p className="text-[13px] sm:text-[14px] text-[#444b55] mt-1.5 leading-snug">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Hover Line */}
                  <span className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#ed710b] group-hover:w-full transition-all duration-500" />
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>}

          {/* Custom Pagination */}
          <div className="flex justify-center items-center gap-3 mt-7">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  swiperInstance?.slideToLoop(index);
                }}
                aria-label={`${projectsSectionData.paginationAriaLabelPrefix}${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-[11px] rounded-full transition-all duration-500 ${
                  activeIndex === index
                    ? "w-[34px] bg-[#ed710b]"
                    : "w-[11px] bg-[#d4d7db] hover:bg-[#102b4b]/40"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
