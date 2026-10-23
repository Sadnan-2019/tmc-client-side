 import React from "react";
import { Activity, CheckCircle2, ShieldPlus, ArrowRight } from "lucide-react";

const HealthPackages = () => {
  const packages = [
    {
      id: 1,
      title: "Whole Body Checkup",
      subtitle: "Comprehensive health screening for vital organs",
      price: "৳2,500",
      originalPrice: "৳4,000",
      popular: true,
      tests: [
        "Complete Blood Count (CBC)",
        "FBS / Random Blood Sugar",
        "Liver Function Test (SGPT, Bilirubin)",
        "Kidney Function Test (Creatinine, Urea)",
        "Lipid Profile (Cholesterol, Triglycerides)",
        "Urine R/M",
      ],
      whatsappText: "Hello, I would like to book the Whole Body Checkup package.",
    },
    {
      id: 2,
      title: "Diabetic & Kidney Care Package",
      subtitle: "Specialized monitoring for diabetes and renal health",
      price: "৳1,800",
      originalPrice: "৳2,800",
      popular: false,
      tests: [
        "HbA1c (3-Month Average Blood Sugar)",
        "Serum Creatinine & Electrolytes",
        "Urine Albumin & ACR",
        "Fastening Blood Sugar (FBS)",
        "Blood Pressure & Physician Consultation",
      ],
      whatsappText: "Hello, I would like to book the Diabetic & Kidney Care Package.",
    },
    {
      id: 3,
      title: "Maternity & Antenatal Package",
      subtitle: "Safe diagnostic care for expecting mothers",
      price: "৳3,000",
      originalPrice: "৳4,500",
      popular: false,
      tests: [
        "First Trimester / Second Trimester USG",
        "Blood Group & Rh Typing",
        "CBC with Hemoglobin Estimation",
        "Urine Routine Examination",
        "Random Blood Sugar & Viral Markers",
      ],
      whatsappText: "Hello, I would like to book the Maternity & Antenatal Care Package.",
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-24 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-1.5">
            <ShieldPlus className="w-4 h-4 text-emerald-600" />
            Preventative Care
          </span>
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-slate-900">
            Popular Health & Diagnostic Packages
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl">
            Affordable, comprehensive health checkup bundles designed for early detection and lifelong wellness.
          </p>
        </div>

        {/* Packages Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            const bookingLink = `https://wa.me/+8801774966666?text=${encodeURIComponent(pkg.whatsappText)}`;

            return (
              <div
                key={pkg.id}
                className={`bg-transparent rounded-2xl border ${
                  pkg.popular ? "border-emerald-500 shadow-lg relative" : "border-slate-200 shadow-sm"
                } hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden group h-full p-6 sm:p-8`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <span className="absolute top-4 right-4 bg-emerald-600 text-white text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  {/* Package Title & Subtitle */}
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-4 text-emerald-600">
                      <Activity className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors mb-1">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Pricing Box */}
                  <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-slate-100">
                    <span className="text-3xl font-black text-slate-900">{pkg.price}</span>
                    <span className="text-sm font-medium text-slate-400 line-through">{pkg.originalPrice}</span>
                    <span className="ml-auto text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                      Save Big
                    </span>
                  </div>

                  {/* Tests List */}
                  <div className="space-y-3 mb-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Includes Tests:</p>
                    <ul className="space-y-2.5">
                      {pkg.tests.map((test, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Book Button */}
                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <a
                    href={bookingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-semibold py-3 px-4 rounded-xl text-sm transition-all duration-300 shadow-md shadow-emerald-950/20 group/btn"
                  >
                    <span>Book Package</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HealthPackages;