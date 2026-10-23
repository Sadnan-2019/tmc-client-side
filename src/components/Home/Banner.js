import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, PhoneCall, Calendar } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "./Banner.css";
import slide1 from "../../assets/images/banner2.jpg";
import slide2 from "../../assets/images/tmch5.jpg";
import slide3 from "../../assets/images/tmch2.jpg";
// Motion variants for smooth staggered entry
const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: custom * 0.15,
      ease: [0.25, 1, 0.5, 1],
    },
  }),
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
};

 
const Banner = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      id: 1,
      image: slide1, 
      subtitle: "Trishal, Mymensingh • Open 24/7",
      title: "Premier Diagnostic Center & Hospital in Trishal",
      description:
        "Providing 24/7 reliable clinical care, advanced diagnostics, expert specialist consultations, and emergency support under one roof.",
      primaryBtn: "Book Appointment",
      primaryLink: "https://wa.me/+8801774966666",
      isExternalPrimary: true,
      secondaryBtn: "Order Home Test",
      secondaryLink: "tel:+8801774955555",
      isExternalSecondary: true,
    },
    {
      id: 2,
      image: slide2,
      subtitle: "Fast & Precise Diagnostics",
      title: "Advanced Medical Technology & Pathology",
      description:
        "Equipped with state-of-the-art diagnostic machinery ensuring 100% accurate lab results, digital X-rays, and modern health screening packages.",
      primaryBtn: "Explore Technology",
      primaryLink: "/technology",
      isExternalPrimary: false,
      secondaryBtn: "Call Hotline",
      secondaryLink: "tel:+8801774966666",
      isExternalSecondary: true,
    },
    {
      id: 3,
      image: slide3,
      subtitle: "Doorstep Healthcare Convenience",
      title: "24/7 Home Sample Collection  ",
      description:
        "Skip the travel. Get professional pathology sample collection directly from your home and consult expert doctors online anytime.",
      primaryBtn: "Request Home Sample",
      primaryLink: "tel:+8801774955555",
      isExternalPrimary: true,
      secondaryBtn: "Video Consultancy",
      secondaryLink: "https://wa.me/+8801774966666",
      isExternalSecondary: true,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-slate-900 group">
      {/* Custom Swiper Controls */}
      <button className="custom-prev absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 hover:bg-emerald-600 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:flex shadow-lg">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button className="custom-next absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 hover:bg-emerald-600 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:flex shadow-lg">
        <ChevronRight className="w-6 h-6" />
      </button>

      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        speed={1000}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
        }}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="heroSwiper"
      >
        {slides.map((slide, index) => {
          const isActive = activeIndex === index;

          return (
            <SwiperSlide key={slide.id}>
              <div className="relative min-h-[85vh] sm:min-h-[90vh] lg:min-h-[92vh] flex items-center overflow-hidden">
                {/* Background Image with Ken Burns Zoom Effect */}
                <motion.div
                  className="absolute inset-0 bg-center bg-cover bg-no-repeat"
                  style={{ backgroundImage: `url(${slide.image})` }}
                  animate={{ scale: isActive ? 1.08 : 1 }}
                  transition={{ duration: 7, ease: "linear" }}
                />

                {/* Dark Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30 z-10" />

                {/* Hero Content Area */}
                <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20">
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <div className="max-w-3xl">
                        {/* Subtitle Badge */}
                        <motion.div
                          custom={0}
                          variants={textVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="mb-4 sm:mb-6"
                        >
                          <span className="inline-flex items-center gap-2 bg-emerald-600/90 text-white px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md border border-emerald-400/30 shadow-lg">
                            <span className="w-2 h-2 rounded-full bg-emerald-200 animate-ping" />
                            {slide.subtitle}
                          </span>
                        </motion.div>

                        {/* Title (H1 on first slide for SEO) */}
                        {index === 0 ? (
                          <motion.h1
                            custom={1}
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.15] tracking-tight mb-4 sm:mb-6 drop-shadow-md"
                          >
                            {slide.title}
                          </motion.h1>
                        ) : (
                          <motion.h2
                            custom={1}
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.15] tracking-tight mb-4 sm:mb-6 drop-shadow-md"
                          >
                            {slide.title}
                          </motion.h2>
                        )}

                        {/* Description */}
                        <motion.p
                          custom={2}
                          variants={textVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8 sm:mb-10 font-normal"
                        >
                          {slide.description}
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                          custom={3}
                          variants={textVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-5"
                        >
                          {slide.isExternalPrimary ? (
                            <a
                              href={slide.primaryLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold rounded-full px-7 py-3.5 text-sm sm:text-base transition-all duration-300 shadow-xl shadow-emerald-950/50 group/btn"
                            >
                              <Calendar className="w-4 h-4" />
                              <span>{slide.primaryBtn}</span>
                              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </a>
                          ) : (
                            <Link
                              to={slide.primaryLink}
                              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold rounded-full px-7 py-3.5 text-sm sm:text-base transition-all duration-300 shadow-xl shadow-emerald-950/50 group/btn"
                            >
                              <span>{slide.primaryBtn}</span>
                              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                          )}

                          {slide.isExternalSecondary ? (
                            <a
                              href={slide.secondaryLink}
                              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:scale-95 text-white font-semibold rounded-full px-7 py-3.5 text-sm sm:text-base backdrop-blur-md border border-white/25 transition-all duration-300 shadow-lg"
                            >
                              <PhoneCall className="w-4 h-4" />
                              {slide.secondaryBtn}
                            </a>
                          ) : (
                            <Link
                              to={slide.secondaryLink}
                              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 active:scale-95 text-white font-semibold rounded-full px-7 py-3.5 text-sm sm:text-base backdrop-blur-md border border-white/25 transition-all duration-300 shadow-lg"
                            >
                              {slide.secondaryBtn}
                            </Link>
                          )}
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Custom Bottom Pagination Dots Container */}
      <div className="custom-pagination absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center gap-2" />
    </section>
  );
};

export default Banner;