
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqSectionData } from "@/data";

const faqColumns = [
  faqSectionData.items.slice(0, 4),
  faqSectionData.items.slice(4),
];

const faqVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function FAQSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(faqSectionData.initialActiveId);

  const toggleFaq = (id: number) => {
    setActiveFaq((previous) => (previous === id ? null : id));
  };

  const renderFaq = (faq: (typeof faqSectionData.items)[number], index: number) => {
    const isOpen = activeFaq === faq.id;

    return (
      <motion.div
        key={faq.id}
        variants={faqVariants}
        className={`group overflow-hidden rounded-[11px] border transition-all duration-300 ${
          isOpen
            ? "border-[#102b4b] shadow-[0_5px_18px_rgba(16,43,75,0.08)]"
            : "border-[#dedede] bg-white hover:border-[#ed710b] hover:shadow-[0_5px_18px_rgba(16,43,75,0.06)]"
        }`}
      >
        {/* QUESTION BUTTON */}
        <button
          type="button"
          onClick={() => toggleFaq(faq.id)}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${faq.id}`}
          className={`relative flex w-full items-center justify-between gap-4 px-5 py-[15px] sm:px-7 sm:py-[17px] text-left transition-all duration-300 ${
            isOpen
              ? "bg-[#102b4b] text-white"
              : "bg-white text-[#102b4b] hover:bg-[#fffaf6]"
          }`}
        >
          <span className="text-[15px] sm:text-[17px] lg:text-[18px] font-bold leading-[1.4]">
            {faq.question}
          </span>

          <motion.span
            animate={{
              rotate: isOpen ? 180 : 0,
            }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="shrink-0"
          >
            <ChevronDown
              size={21}
              strokeWidth={2}
              className={
                isOpen
                  ? "text-white"
                  : "text-[#26384b] group-hover:text-[#ed710b]"
              }
            />
          </motion.span>
        </button>

        {/* ANSWER */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`faq-answer-${faq.id}`}
              key="answer"
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                height: {
                  duration: 0.4,
                  ease: [0.04, 0.62, 0.23, 0.98],
                },
                opacity: {
                  duration: 0.25,
                },
              }}
              className="overflow-hidden"
            >
              <div className="flex items-stretch gap-3 bg-[#f7f7f7] px-5 py-4 sm:px-6 sm:py-[15px]">
                {/* ORANGE ANSWER ACCENT */}
                <motion.div
                  initial={{
                    scaleY: 0,
                  }}
                  animate={{
                    scaleY: 1,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1,
                  }}
                  className="w-[5px] shrink-0 origin-top rounded-full bg-[#ed710b]"
                />

                <p className="text-[13px] sm:text-[15px] leading-[1.55] text-[#303b49]">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <section
      id={faqSectionData.sectionId}
      className="relative isolate w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16 scroll-mt-20"
    >
      {/* ==================================
          INDUSTRIAL BACKGROUND IMAGE
      =================================== */}

      <div className="pointer-events-none absolute -right-5 -top-8 -z-10 h-[210px] w-[300px] opacity-[1] sm:h-[260px] sm:w-[390px] lg:h-[300px] lg:w-[470px]">
        <Image
          src={faqSectionData.backgroundImage}
          alt=""
          fill
          sizes="(max-width: 640px) 300px, 470px"
          className="object-contain object-right-top"
        />
      </div>

      {/* ==================================
          MAIN CONTAINER
      =================================== */}

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* ==================================
            SECTION HEADING
        =================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative z-10 mx-auto mb-10 max-w-[850px] text-center sm:mb-12"
        >

          {/* SMALL LABEL */}
          <div className="mb-3 flex items-center justify-center gap-4">

            <span className="h-[2px] w-12 sm:w-16 bg-[#ed710b]" />

            <span className="text-[12px] sm:text-[14px] font-bold uppercase tracking-[0.35em] text-[#102b4b]">
              {faqSectionData.eyebrow}
            </span>

            <span className="h-[2px] w-12 sm:w-16 bg-[#ed710b]" />

          </div>

          {/* MAIN TITLE */}
          <h2 className="text-[30px] font-extrabold leading-[1.2] tracking-tight text-[#102b4b] sm:text-[40px] md:text-[46px] lg:text-[50px]">
            {faqSectionData.titleFirstPart}{" "}
            <span className="text-[#ed710b]">
              {faqSectionData.titleHighlight}
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-4 max-w-[650px] text-[14px] leading-[1.7] text-[#454b55] sm:text-[17px]">
            {faqSectionData.description}
          </p>

        </motion.div>


        {/* ==================================
            FAQ TWO COLUMN GRID
        =================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.08,
          }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="relative z-10 grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-6"
        >

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-4">
            {faqColumns[0].map((faq, index) =>
              renderFaq(faq, index)
            )}
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-4">
            {faqColumns[1].map((faq, index) =>
              renderFaq(faq, index)
            )}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
