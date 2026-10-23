import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ChevronRight, Heart } from "lucide-react";
import WhatsApp from "../../WhatsApp/WhatsApp";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Hospital Brand & NAP (2 Columns Wide on LG) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-2xl font-black text-white tracking-wide">
              TRISHAL <span className="text-emerald-500">MEDICAL CENTER</span>
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your trusted 24/7 diagnostic center and hospital in Mymensingh. Delivering advanced clinical healthcare, expert doctor consultations, and home sample collection.
            </p>

            {/* Local NAP Info */}
            <div className="space-y-2.5 pt-2 text-xs sm:text-sm">
              <div className="flex items-start gap-3 text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-1" />
                <span>ZeroPoint, Noudhar, Trishal 2220, Mymensingh, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Emergency Hotline: +880 1774-966666</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>info@tmchospital.com</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Clock className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Open 24 Hours / 7 Days a Week</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 pb-1 border-b border-slate-800 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "About Us", path: "/about" },
                { name: "Our Departments", path: "/departments" },
                { name: "Specialist Doctors", path: "/alldoctorlist" },
                { name: "Health Packages", path: "/packages" },
                { name: "Equipment & Tech", path: "/equipment" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="hover:text-emerald-400 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Medical Services */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 pb-1 border-b border-slate-800 inline-block">
              Key Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                "Home Sample Collection",
                "24/7 Emergency & Ambulance",
                "Online Video Consultation",
                "Digital X-Ray & USG",
                "Pathology Laboratory",
              ].map((service, idx) => (
                <li key={idx} className="flex items-center gap-1 text-slate-400">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Help & Legal */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 pb-1 border-b border-slate-800 inline-block">
              Support
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Contact Us", path: "/contact" },
                { name: "Book Appointment", path: "/alldoctorlist" },
                { name: "Privacy Policy", path: "/privacy" },
                { name: "Terms of Service", path: "/terms" },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.path}
                    className="hover:text-emerald-400 transition-colors flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Credit Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Trishal Medical Center (TMC). All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Designed for clinical excellence in Mymensingh</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
          </p>
        </div>

      </div>

      {/* Floating WhatsApp Action Button */}
      <WhatsApp />
    </footer>
  );
};

export default Footer;