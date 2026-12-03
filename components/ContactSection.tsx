
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Send,
  CheckCircle2,
} from "lucide-react";
import { contactSectionDataNew } from "@/data";

const contactIcons = { MapPin, Phone, Mail, Clock };
const contactDetails = contactSectionDataNew.details;

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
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

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setStatus("");
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch(contactSectionDataNew.form.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(contactSectionDataNew.form.errorMessage);
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={contactSectionDataNew.sectionId}
      className="relative isolate w-full overflow-hidden bg-[#f8f9fb] py-8 sm:py-12 lg:py-16 scroll-mt-20"
    >
      {/* ==================================
          BACKGROUND DECORATION
      =================================== */}

      <div className="absolute right-0 top-0 -z-10 h-[300px] w-[350px] opacity-[1] pointer-events-none sm:h-[400px] sm:w-[500px]">
        <Image
          src={contactSectionDataNew.backgroundImage}
          alt=""
          fill
          sizes="500px"
          className="object-contain object-right-top"
        />
      </div>

      <div className="absolute bottom-0 left-0 -z-10 h-[250px] w-[300px] rounded-full bg-[#ed710b]/[0.04] blur-[100px] pointer-events-none" />


      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* ==================================
            SECTION HEADING
        =================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mx-auto mb-12 max-w-[800px] text-center sm:mb-16"
        >

          <div className="mb-4 flex items-center justify-center gap-4">

            <span className="h-[2px] w-12 bg-[#ed710b] sm:w-16" />

            <span className="text-[12px] font-bold uppercase tracking-[0.35em] text-[#ed710b] sm:text-[14px]">
              {contactSectionDataNew.eyebrow}
            </span>

            <span className="h-[2px] w-12 bg-[#ed710b] sm:w-16" />

          </div>

          <h2 className="text-[30px] font-extrabold leading-[1.2] text-[#102039] sm:text-[40px] md:text-[46px] lg:text-[50px]">
            {contactSectionDataNew.titleFirstPart}{" "}
            <span className="text-[#ed710b]">
              {contactSectionDataNew.titleHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[650px] text-[14px] leading-[1.8] text-[#5d6674] sm:text-[17px]">
            {contactSectionDataNew.description}
          </p>

        </motion.div>


        {/* ==================================
            CONTACT MAIN GRID
        =================================== */}

        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 xl:gap-14">


          {/* ==================================
              LEFT - CONTACT INFORMATION
          =================================== */}

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col overflow-hidden rounded-2xl bg-[#102039] p-6 sm:p-8 lg:p-9"
          >


            <div className="absolute inset-0 pointer-events-none">

              <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#102039]/90 via-[#102039]/90 to-[#102039]" />

              <div className="absolute bottom-0 right-0 h-[100%] w-full opacity-35">
                <Image
                  src={contactSectionDataNew.mainImage}
                  alt={contactSectionDataNew.mainImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
              </div>

            </div>


            <div className="relative z-20">

              {/* Small Heading */}

              <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#f58220]">
                <span className="h-[2px] w-7 bg-[#f58220]" />
                {contactSectionDataNew.panelEyebrow}
              </span>


              <h3 className="mt-4 text-[27px] font-bold leading-tight text-white sm:text-[32px]">
                {contactSectionDataNew.panelTitleFirstLine}
                <br />
                <span className="text-[#f58220]">
                  {contactSectionDataNew.panelTitleHighlight}
                </span>
              </h3>


              <p className="mt-4 max-w-[400px] text-[14px] leading-[1.8] text-[#cbd5e1] sm:text-[15px]">
                {contactSectionDataNew.panelDescription}
              </p>


              {/* CONTACT DETAILS */}

              <div className="mt-9 space-y-6">

                {contactDetails.map((item, index) => {

                  const Icon = contactIcons[item.icon as keyof typeof contactIcons];

                  const content = (
                    <motion.div
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.25 }}
                      className="group flex items-start gap-4"
                    >

                      <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-lg border border-[#f58220]/30 bg-[#f58220]/10 transition-all duration-300 group-hover:bg-[#f58220] group-hover:shadow-[0_0_20px_rgba(245,130,32,0.25)]">

                        <Icon
                          size={21}
                          className="text-[#f58220] transition-colors duration-300 group-hover:text-white"
                        />

                      </div>

                      <div className="pt-0.5">

                        <h4 className="text-[15px] font-bold text-white">
                          {item.title}
                        </h4>

                        <p className="mt-1 max-w-[300px] text-[13px] leading-[1.7] text-[#cbd5e1] transition-colors duration-300 group-hover:text-white sm:text-[14px]">
                          {item.value}
                        </p>

                      </div>

                    </motion.div>
                  );

                  return (
                    <div key={index}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </div>
                  );
                })}

              </div>

            </div>

          </motion.div>



          {/* ==================================
              RIGHT - CONTACT FORM
          =================================== */}

          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0_10px_45px_rgba(16,32,57,0.06)] sm:p-8 lg:p-9"
          >

            <div className="mb-7">

              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#ed710b]">
                {contactSectionDataNew.form.eyebrow}
              </span>

              <h3 className="mt-2 text-[25px] font-bold text-[#102039] sm:text-[30px]">
                {contactSectionDataNew.form.title}
              </h3>

              <p className="mt-2 text-[14px] leading-[1.7] text-[#687386]">
                {contactSectionDataNew.form.description}
              </p>

            </div>


            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* NAME + EMAIL */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>

                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[13px] font-semibold text-[#102039]"
                  >
                    {contactSectionDataNew.form.nameLabel} <span className="text-[#ed710b]">{contactSectionDataNew.form.requiredMark}</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={contactSectionDataNew.form.namePlaceholder}
                    required
                    autoComplete="name"
                    className="w-full rounded-lg border border-[#e1e5eb] bg-[#fafbfc] px-4 py-3 text-[14px] text-[#102039] outline-none transition-all duration-300 placeholder:text-[#9ca3af] hover:border-[#ed710b]/50 focus:border-[#ed710b] focus:bg-white focus:ring-4 focus:ring-[#ed710b]/10"
                  />

                </div>


                <div>

                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[13px] font-semibold text-[#102039]"
                  >
                    {contactSectionDataNew.form.emailLabel} <span className="text-[#ed710b]">{contactSectionDataNew.form.requiredMark}</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={contactSectionDataNew.form.emailPlaceholder}
                    required
                    autoComplete="email"
                    className="w-full rounded-lg border border-[#e1e5eb] bg-[#fafbfc] px-4 py-3 text-[14px] text-[#102039] outline-none transition-all duration-300 placeholder:text-[#9ca3af] hover:border-[#ed710b]/50 focus:border-[#ed710b] focus:bg-white focus:ring-4 focus:ring-[#ed710b]/10"
                  />

                </div>

              </div>


              {/* PHONE + SUBJECT */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>

                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-[13px] font-semibold text-[#102039]"
                  >
                    {contactSectionDataNew.form.phoneLabel}
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={contactSectionDataNew.form.phonePlaceholder}
                    autoComplete="tel"
                    className="w-full rounded-lg border border-[#e1e5eb] bg-[#fafbfc] px-4 py-3 text-[14px] text-[#102039] outline-none transition-all duration-300 placeholder:text-[#9ca3af] hover:border-[#ed710b]/50 focus:border-[#ed710b] focus:bg-white focus:ring-4 focus:ring-[#ed710b]/10"
                  />

                </div>


                <div>

                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-[13px] font-semibold text-[#102039]"
                  >
                    {contactSectionDataNew.form.subjectLabel} <span className="text-[#ed710b]">{contactSectionDataNew.form.requiredMark}</span>
                  </label>

                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-[#e1e5eb] bg-[#fafbfc] px-4 py-3 text-[14px] text-[#102039] outline-none transition-all duration-300 hover:border-[#ed710b]/50 focus:border-[#ed710b] focus:bg-white focus:ring-4 focus:ring-[#ed710b]/10"
                  >

                    <option value="" disabled>
                      {contactSectionDataNew.form.subjectPlaceholder}
                    </option>

                    {contactSectionDataNew.form.subjects.map((subject, index) => (
                      <option key={index} value={subject}>
                        {subject}
                      </option>
                    ))}

                  </select>

                </div>

              </div>


              {/* MESSAGE */}

              <div>

                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[13px] font-semibold text-[#102039]"
                >
                  {contactSectionDataNew.form.messageLabel} <span className="text-[#ed710b]">{contactSectionDataNew.form.requiredMark}</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={contactSectionDataNew.form.messagePlaceholder}
                  required
                  rows={5}
                  className="w-full resize-none rounded-lg border border-[#e1e5eb] bg-[#fafbfc] px-4 py-3 text-[14px] text-[#102039] outline-none transition-all duration-300 placeholder:text-[#9ca3af] hover:border-[#ed710b]/50 focus:border-[#ed710b] focus:bg-white focus:ring-4 focus:ring-[#ed710b]/10"
                />

              </div>


              {/* STATUS MESSAGE */}

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700"
                >
                  <CheckCircle2 size={19} />
                  {contactSectionDataNew.form.successMessage}
                </div>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                >
                  {contactSectionDataNew.form.errorMessage}
                </p>
              )}


              {/* SUBMIT BUTTON */}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{
                  scale: isSubmitting ? 1 : 1.02,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#ed710b] px-7 py-[15px] text-[15px] font-bold text-white shadow-[0_7px_20px_rgba(237,113,11,0.2)] transition-all duration-300 hover:bg-[#d96100] hover:shadow-[0_10px_28px_rgba(237,113,11,0.3)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >

                {isSubmitting ? contactSectionDataNew.form.submitBusy : contactSectionDataNew.form.submitIdle}

                <Send
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

              </motion.button>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  );
}
