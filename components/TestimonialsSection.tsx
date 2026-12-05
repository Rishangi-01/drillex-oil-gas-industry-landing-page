
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import {
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { testimonialsSectionData } from "@/data";

const gallery = testimonialsSectionData.gallery;
const testimonials = testimonialsSectionData.items;

export default function TestimonialsSection() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const currentTestimonial =
    testimonials[activeIndex % testimonials.length] ?? {
      quote: testimonialsSectionData.testimonial.quote,
      name: testimonialsSectionData.testimonial.name,
      role: testimonialsSectionData.testimonial.position,
      avatar: testimonialsSectionData.testimonial.avatar,
    };

  return (
    <section
      id={testimonialsSectionData.sectionId}
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16 scroll-mt-20"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10">

        {/* =================================
            TOP HEADING
        ================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center mb-6 sm:mb-6">

          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="flex items-center gap-5 mb-5">
              <span className="w-12 sm:w-14 h-[2px] bg-[#ed710b]" />

              <span className="text-[12px] sm:text-[14px] font-bold tracking-[0.3em] uppercase text-[#102b4b]">
                {testimonialsSectionData.eyebrow}
              </span>

              <span className="w-12 sm:w-14 h-[2px] bg-[#ed710b]" />
            </div>

            <h2 className="text-[34px] sm:text-[43px] lg:text-[48px] xl:text-[52px] leading-[1.15] font-extrabold tracking-tight text-[#102b4b]">
              {testimonialsSectionData.titleFirstLine}
              <br />

              <span className="text-[#ed710b]">
                {testimonialsSectionData.titleHighlight}
              </span>
            </h2>

          </motion.div>


          {/* Right Description */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:border-l-2 border-[#d5d5d5] lg:pl-10"
          >
            <p className="text-[15px] sm:text-[17px] lg:text-[19px] leading-[1.6] text-[#444b55]">
              {testimonialsSectionData.description}
            </p>
          </motion.div>

        </div>


        {/* =================================
            TESTIMONIAL + IMAGE CAROUSEL
        ================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-12 xl:gap-14 items-center">

          {/* LEFT: TESTIMONIAL CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col"
          >

            {/* Quote Mark */}
            <span className="text-[82px] sm:text-[94px] leading-[0.75] font-extrabold text-[#ed710b]">
              “
            </span>


            {/* Testimonial Text & Client Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <blockquote className="mt-2 text-[16px] sm:text-[18px] lg:text-[19px] italic leading-[1.55] font-medium text-[#202a37]">
                  {currentTestimonial.quote}
                </blockquote>

                {/* Client Details */}
                <div className="flex items-center gap-5 mt-8">
                  {/* Client Avatar */}
                  <div className="relative shrink-0 w-[90px] h-[90px] sm:w-[104px] sm:h-[104px] rounded-full overflow-hidden border-[3px] border-[#f0f2f4] shadow-md">
                    <Image
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      fill
                      sizes="104px"
                      className="object-cover"
                    />
                  </div>

                  {/* Orange Divider */}
                  <div className="w-[3px] h-[76px] bg-[#ed710b] rounded-full" />

                  {/* Client Information */}
                  <div className="min-w-0">
                    <h3 className="text-[20px] sm:text-[23px] font-extrabold text-[#102b4b]">
                      {currentTestimonial.name}
                    </h3>

                    <p className="text-[14px] sm:text-[16px] text-[#626873] mt-1">
                      {currentTestimonial.role}
                    </p>

                    {/* Star Rating */}
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star, index) => (
                        <Star
                          key={index}
                          size={21}
                          strokeWidth={1}
                          fill="#ed8b00"
                          color="#ed8b00"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>


            {/* CUSTOM NAVIGATION */}
            <div className="flex items-center gap-4 mt-9">

              <button
                type="button"
                aria-label={testimonialsSectionData.previousAriaLabel}
                onClick={() => swiper?.slidePrev()}
                className="group w-[42px] h-[42px] rounded-full border border-[#bfc2c7] flex items-center justify-center text-[#102b4b] hover:bg-[#102b4b] hover:text-white hover:border-[#102b4b] hover:scale-105 transition-all duration-300"
              >
                <ChevronLeft size={23} />
              </button>

              <button
                type="button"
                aria-label={testimonialsSectionData.nextAriaLabel}
                onClick={() => swiper?.slideNext()}
                className="group w-[42px] h-[42px] rounded-full border border-[#bfc2c7] flex items-center justify-center text-[#102b4b] hover:bg-[#102b4b] hover:text-white hover:border-[#102b4b] hover:scale-105 transition-all duration-300"
              >
                <ChevronRight size={23} />
              </button>

            </div>

          </motion.div>



          {/* RIGHT: SWIPER IMAGE GALLERY */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative min-w-0 w-full"
          >

            {mounted && <Swiper
              modules={[Autoplay]}
              onSwiper={setSwiper}
              onSlideChange={(instance) =>
                setActiveIndex(instance.realIndex)
              }
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              speed={900}
              grabCursor={true}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              className="testimonial-gallery"
            >

              {gallery.map((item, index) => (
                <SwiperSlide key={index}>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4">

                    {item.images.map((image, index) => (
                      <div
                        key={index}
                        className="group relative w-full aspect-[0.85/1] sm:aspect-[0.88/1] lg:aspect-[0.83/1] xl:aspect-[0.85/1] overflow-hidden rounded-[18px] sm:rounded-[22px] bg-gray-100"
                      >

                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 1024px) 45vw, 27vw"
                          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                        />

                        {/* Image Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071b32]/35 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Orange Image Accent */}
                        <div className="absolute bottom-0 left-0 w-0 h-[5px] bg-[#ed710b] group-hover:w-full transition-all duration-500" />

                      </div>
                    ))}

                  </div>

                </SwiperSlide>
              ))}

            </Swiper>}

          </motion.div>

        </div>

      </div>
    </section>
  );
}
