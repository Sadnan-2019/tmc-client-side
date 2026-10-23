import React, { useEffect, useState } from "react";
import { MessageSquareQuote, Star } from "lucide-react";
import quoite from "../../assets/images/quote.png";
import Review from "./Review";

const Testimonial = () => {
  const [allReviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://tmc-server-side-theta.vercel.app/all-review`)
      .then((res) => res.json())
      .then((data) => {
        setReviews(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching reviews:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-white py-16 lg:py-24 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-8">
          <div className="space-y-3">
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide inline-flex items-center gap-1.5">
              <MessageSquareQuote className="w-4 h-4 text-emerald-600" />
              Patient Testimonials
            </span>
            <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900">
              What Our Patients Say
            </h2>
          </div>
          <div>
            <img 
              className="w-16 sm:w-20 opacity-80" 
              src={quoite} 
              alt="Quote Icon" 
            />
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-slate-100 rounded-2xl h-64 animate-pulse p-6 border border-slate-200" />
            ))}
          </div>
        ) : (
          /* Reviews Grid Container */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {allReviews.map((review) => (
              <Review key={review._id || review.id} review={review} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default Testimonial;