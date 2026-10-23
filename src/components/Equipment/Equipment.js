import React from "react";
import machine1 from "../../assets/images/machine2.jpeg";
import machine2 from "../../assets/images/machine3.jpeg";
import machine3 from "../../assets/images/machine4.jpeg";
import machine4 from "../../assets/images/machine5.jpeg";
import machine5 from "../../assets/images/machine6.jpeg";
import machine6 from "../../assets/images/machine7.jpeg";
import machine7 from "../../assets/images/machine8.jpeg";
import machine8 from "../../assets/images/machine9.jpeg";
import machine9 from "../../assets/images/machine10.jpeg";
import machine10 from "../../assets/images/machine11.jpeg";
import { Cpu } from "lucide-react";
// import "./Equipment.css"

const Equipment = () => {
  const machines = [
    { id: 1, img: machine1, title: "Advanced Diagnostic Scanner" },
    { id: 2, img: machine2, title: "Digital X-Ray System" },
    { id: 3, img: machine3, title: "High-Precision Ultrasound" },
    { id: 4, img: machine4, title: "Automated Biochemistry Analyzer" },
    { id: 5, img: machine5, title: "Pathology Laboratory Unit" },
    { id: 6, img: machine6, title: "Cardiology ECG Machine" },
    { id: 7, img: machine7, title: "Modern ICU Life Support" },
    { id: 8, img: machine8, title: "Hematology Analyzer" },
    { id: 9, img: machine9, title: "Digital Imaging Equipment" },
    { id: 10, img: machine10, title: "Precision Medical Technology" },
  ];

  return (
    <section className="bg-white py-16 lg:py-24 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-emerald-600" />
            State-of-the-Art Infrastructure
          </span>
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-slate-900">
            Our Technology
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl">
            Equipped with cutting-edge medical machinery and diagnostic technology to ensure 100% accurate clinical results.
          </p>
        </div>

        {/* Responsive Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {machines.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Label */}
              <div className="p-4 text-center bg-transparent mt-auto border-t border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm sm:text-base group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Equipment;