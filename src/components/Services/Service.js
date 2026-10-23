import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./Service.css";

const Service = ({ doctor }) => {
  // Destructure with fallback safety
  const { _id, dept_name, description, imageUrl } = doctor;

  return (
    <Link
      to={`/department/${_id || dept_name?.toLowerCase().replace(/\s+/g, "-")}`}
      className="group relative bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 hover:border-emerald-500 p-6 transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-xl flex flex-col justify-between h-full"
    >
      <div>
        {/* Icon / Image Container with Soft Emerald Tint */}
        <div className="w-14 h-14 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-5 p-2.5 group-hover:bg-emerald-600 transition-colors duration-300">
          <img
            src={imageUrl}
            alt={dept_name || "Department Icon"}
            className="w-full h-full object-contain filter group-hover:brightness-0 group-hover:invert transition-all duration-300"
          />
        </div>

        {/* Department Title & Description */}
        <div className="space-y-2 mb-6">
          <h3 className="font-bold text-slate-900 text-xl group-hover:text-emerald-600 transition-colors">
            {dept_name}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>
      </div>

      {/* Explore Department Link Indicator */}
      <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 group-hover:text-emerald-700 pt-4 border-t border-slate-100 transition-colors">
        <span>Explore Specialists</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};

export default Service;