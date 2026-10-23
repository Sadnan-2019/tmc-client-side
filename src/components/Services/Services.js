import React, { useEffect, useState } from "react";
import Service from "./Service";
import "./Services.css";

const Services = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://tmc-server-side-theta.vercel.app/all-department`)
      .then((res) => res.json())
      .then((data) => {
        setDepartments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching departments:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-white py-16 lg:py-24 text-slate-900 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide">
            Medical Expertise
          </span>
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-slate-900">
            Our Specialized Departments
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl">
            Explore our comprehensive medical specialties staffed by expert consultants and equipped with advanced technology.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-slate-100 rounded-2xl h-64 animate-pulse p-6 border border-slate-200" />
            ))}
          </div>
        ) : (
          /* Departments Grid Container */
          <div className="mx-auto grid justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl">
            {departments.map((doctor) => (
              <Service doctor={doctor} key={doctor._id || doctor.dept_name} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default Services;