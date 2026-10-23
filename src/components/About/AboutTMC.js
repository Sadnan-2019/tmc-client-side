import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ShieldCheck, Stethoscope, Sparkles, ArrowRight } from "lucide-react";
import slide1 from "../../assets/images/TRUST.jpg";

const AboutTMC = () => {
  const highlights = [
    {
      title: "Modern Equipment",
      description: "State-of-the-art diagnostic machinery for 100% precise test results.",
      icon: <Sparkles className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Clean & Hygienic Environment",
      description: "Immaculately maintained facilities ensuring patient safety and comfort.",
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Experienced Staff",
      description: "Renowned specialist doctors, surgeons, and dedicated nursing staff.",
      icon: <Stethoscope className="w-6 h-6 text-emerald-600" />,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Introductory Text & SEO Keywords */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Welcome to Trishal Medical Center
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
              Your Trusted Partner for Quality Clinical Care in Mymensingh
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Recognized as the <strong className="text-slate-900 font-semibold">best hospital in Trishal</strong>, Trishal Medical Center (TMC) is dedicated to delivering world-class medical services. Operating as an <strong className="text-slate-900 font-semibold">advanced diagnostic center Mymensingh</strong> residents rely on, we bring expert consultations, round-the-clock emergency care, and diagnostic precision together under one roof.
            </p>

            {/* Key Highlights Bullet Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {highlights.map((item, index) => (
                <div key={index} className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-full px-8 py-4 text-sm sm:text-base transition-all duration-300 shadow-lg shadow-emerald-900/20 group"
              >
                <span>Learn More About TMC</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Facility Photo & Visual Trust Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src={slide1}
                  alt="Trishal Medical Center Facility and Healthcare Services"
                  className="w-full h-[420px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Experience Badge Card */}
              <div className="absolute -bottom-6 -left-6 sm:bottom-8 sm:-left-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-4 max-w-xs">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                  24/7
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Emergency Care</h4>
                  <p className="text-xs text-slate-500">Always open to serve the community with dedication[cite: 1].</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutTMC;