import React from "react";
import { Droplet, UserSearch, Video, Ambulance, ArrowRight } from "lucide-react";

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      icon: <Droplet className="w-7 h-7 text-rose-500" />,
      title: "24/7 Home Sample Collection",
      description: "Fast, reliable pathology sample pickup at your doorstep.",
      badge: "Book Now",
      link: "tel:+8801774955555",
      isExternal: true,
      bgColor: "bg-rose-50 text-rose-600 border-rose-100",
      hoverColor: "group-hover:bg-rose-500 group-hover:text-white",
    },
    {
      id: 2,
      icon: <UserSearch className="w-7 h-7 text-emerald-600" />,
      title: "Find a Specialist Doctor",
      description: "Browse expert consultants across 10+ medical departments.",
      badge: "Search Doctor",
      link: "https://wa.me/+8801774966666",
      isExternal: true,
      bgColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      hoverColor: "group-hover:bg-emerald-600 group-hover:text-white",
    },
    {
      id: 3,
      icon: <Video className="w-7 h-7 text-sky-600" />,
      title: "Online Video Consultation",
      description: "Connect with doctors remotely via instant video call.",
      badge: "Start Call",
      link: "https://wa.me/+8801774966666",
      isExternal: true,
      bgColor: "bg-sky-50 text-sky-600 border-sky-100",
      hoverColor: "group-hover:bg-sky-600 group-hover:text-white",
    },
    {
      id: 4,
      icon: <Ambulance className="w-7 h-7 text-amber-600" />,
      title: "24/7 Emergency & Ambulance",
      description: "Immediate emergency response and ambulance support.",
      badge: "Call Hotline",
      link: "tel:+8801774966666",
      isExternal: true,
      bgColor: "bg-amber-50 text-amber-600 border-amber-100",
      hoverColor: "group-hover:bg-amber-500 group-hover:text-white",
    },
  ];

  return (
    <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {actions.map((action) => (
          <a
            key={action.id}
            href={action.link}
            target={action.isExternal ? "_blank" : "_self"}
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/10 border border-slate-100 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
          >
            <div>
              {/* Icon Container */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 ${action.bgColor} ${action.hoverColor}`}>
                {action.icon}
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
                {action.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {action.description}
              </p>
            </div>

            {/* Action Footer Indicator */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-sm font-semibold text-slate-900 group-hover:text-emerald-600">
              <span>{action.badge}</span>
              <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all duration-300">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;