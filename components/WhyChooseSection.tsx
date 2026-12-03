
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { whyChooseSectionData } from "@/data";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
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

export default function WhyChooseSection() {
  return (
    <section
      id={whyChooseSectionData.sectionId}
      className="relative isolate w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16 scroll-mt-20"
    >

      
      <div className="absolute -bottom-5 -right-5 w-[180px] sm:w-[250px] lg:w-[330px] h-[260px] sm:h-[350px] lg:h-[420px] opacity-[0.13] pointer-events-none -z-10">
        <Image
          src={whyChooseSectionData.backgroundImage}
          alt={whyChooseSectionData.backgroundAlt}
          fill
          sizes="(max-width: 640px) 180px, 330px"
          className="object-contain object-bottom"
        />
      </div>


      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-12 xl:gap-16 items-center">


          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="relative w-full max-w-[540px] mx-auto lg:mx-0"
          >

            
            <motion.div
              variants={fadeUp}
              className="absolute -top-4 -left-3 sm:-top-5 sm:-left-5 w-[38%] h-[58%] border-t-[12px] sm:border-t-[16px] border-l-[12px] sm:border-l-[16px] border-[#ed710b] z-0"
            />

            {/* Main Image */}
            <motion.div
              variants={fadeUp}
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 w-full aspect-square overflow-hidden bg-gray-100"
            >
              <Image
                src={whyChooseSectionData.mainImage}
                alt={whyChooseSectionData.mainImageAlt}
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-110"
              />

      
              <div className="absolute inset-0 bg-gradient-to-t from-[#071b32]/20 via-transparent to-transparent" />
            </motion.div>


      
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute z-20 bottom-0 left-0 w-[78%] min-h-[100px] sm:min-h-[112px] lg:min-h-[120px]"
            >

      
              <div
                className="absolute inset-0 bg-[#ed710b] translate-x-[10px] translate-y-[5px]"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 77% 100%, 0 100%)",
                }}
              />

      
              <div
                className="absolute inset-0 flex items-center bg-[#0b203b] px-5 sm:px-8 lg:px-9"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 77% 100%, 0 100%)",
                }}
              >
                <p className="text-white italic text-[19px] sm:text-[22px] lg:text-[24px] font-medium leading-[1.35]">
                  {whyChooseSectionData.captionLines[0]}
                  <br />
                  {whyChooseSectionData.captionLines[1]}
                </p>
              </div>

            </motion.div>


      
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute top-0 left-0 w-[36%] h-[4px] bg-[#ed710b] origin-left z-20"
            />

          </motion.div>



      
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={containerVariants}
            className="relative z-10 w-full"
          >

      
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center lg:justify-start gap-4 mb-5"
            >
              <span className="w-14 sm:w-[72px] h-[2px] bg-[#ed710b]" />

              <span className="text-[12px] sm:text-[14px] font-bold tracking-[0.3em] text-[#102b4b] uppercase whitespace-nowrap">
                {whyChooseSectionData.eyebrow}
              </span>

              <span className="w-14 sm:w-[72px] h-[2px] bg-[#ed710b]" />
            </motion.div>


      
            <motion.h2
              variants={fadeUp}
              className="text-[30px] sm:text-[38px] md:text-[43px] xl:text-[46px] font-extrabold leading-[1.14] tracking-tight text-[#102b4b] text-center lg:text-left"
            >
              {whyChooseSectionData.titleFirstLine}
              <br className="hidden xl:block" />

              {" "}{whyChooseSectionData.titleMiddle}{" "}
              <span className="text-[#ed710b]">
                {whyChooseSectionData.titleHighlight}
              </span>
            </motion.h2>


      
            <motion.p
              variants={fadeUp}
              className="mt-5 text-[14px] sm:text-[16px] leading-[1.7] text-[#353b45] text-center lg:text-left"
            >
              {whyChooseSectionData.description}
            </motion.p>


      
            <motion.div
              variants={containerVariants}
              className="relative mt-9 sm:mt-10 space-y-7 sm:space-y-8"
            >

      
              <div className="absolute left-[39px] sm:left-[40px] top-[45px] bottom-[45px] border-l border-dashed border-[#9ca3af] -z-10" />


              {whyChooseSectionData.reasons.map((reason, index) => (
                <motion.div
                  key={reason.id}
                  variants={fadeUp}
                  whileHover={{ x: 7 }}
                  transition={{ duration: 0.3 }}
                  className="group relative flex items-center gap-5 sm:gap-7"
                >

                 
                  <div className={`relative shrink-0 w-[78px] h-[75px] sm:w-[82px] sm:h-[76px] p-2 overflow-hidden rounded-[3px] shadow-sm group-hover:shadow-lg transition-shadow duration-300 bg-[${reason.bgcolor}]`}>

                    <Image
                      src={reason.image}
                      alt={reason.title}
                      width={82}
                      height={76}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                  </div>


      
                  <div className="flex-1 min-w-0">

                    <h3 className="text-[19px] sm:text-[21px] lg:text-[22px] font-extrabold leading-tight text-[#102b4b] group-hover:text-[#ed710b] transition-colors duration-300">
                      {reason.title}
                    </h3>

                    <p className="mt-1 text-[13px] sm:text-[15px] lg:text-[16px] leading-[1.55] text-[#454a53] max-w-[540px]">
                      {reason.description}
                    </p>

                  </div>

                </motion.div>
              ))}

            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
