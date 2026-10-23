import React from "react";
import { Star } from "lucide-react";

const Review = ({ review }) => {
  const { reviewer_name, review_details, imageUrl } = review || {};

  return (
    <div className="bg-transparent rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 flex flex-col justify-between h-full group">
      <div>
        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-4 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>

        {/* Review Details / Message */}
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-6">
          "{review_details || "The environment is nice & professional staff."}"
        </p>
      </div>

      {/* Reviewer Profile Section */}
      <div className="flex items-center gap-4 pt-4 border-t border-slate-100 mt-auto">
        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-500/30 flex-shrink-0 bg-slate-100 shadow-sm">
          <img
            src={imageUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
            alt={reviewer_name || "Patient"}
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200";
            }}
          />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-base group-hover:text-emerald-600 transition-colors">
            {reviewer_name || "Valued Patient"}
          </h3>
          <p className="text-xs text-slate-500 font-medium">Verified Patient, Trishal</p>
        </div>
      </div>
    </div>
  );
};

export default Review;