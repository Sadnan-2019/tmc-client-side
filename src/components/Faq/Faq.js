import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const faqs = [
    {
      question: "How do I book a home sample collection in Trishal?",
      answer:
        "You can easily book a 24/7 home sample collection by calling our hotline directly, clicking the 'Book Now' quick action button on our website, or messaging us via WhatsApp. Our trained phlebotomist will collect your samples safely from your doorstep across Trishal and Mymensingh.",
    },
    {
      question: "What are the visiting hours for specialist doctors?",
      answer:
        "Specialist doctor visiting hours vary by department. Most consultants are available between 4:00 PM and 9:00 PM on weekdays, and extended hours on weekends. You can check individual doctor profiles on our website or call our front desk for today's active schedule.",
    },
    {
      question: "Is emergency ambulance service available 24/7?",
      answer:
        "Yes, Trishal Medical Center provides round-the-clock (24/7) emergency and ambulance support. You can call our emergency hotline instantly at any time of day or night for rapid patient transport.",
    },
    {
      question: "How can I view my diagnostic test reports online?",
      answer:
        "Once your diagnostic tests are completed at our advanced laboratory, you will receive an SMS notification with a secure link to download your digital test reports directly from your smartphone or computer.",
    },
    {
      question: "Where is Trishal Medical Center located?",
      answer:
        "Trishal Medical Center is conveniently located in the heart of Trishal, Mymensingh, making it easily accessible for local residents and patients coming from surrounding areas for advanced diagnostic and specialist healthcare.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // FAQ Schema for Google AI Overviews & Search SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="bg-white py-16 lg:py-24 text-slate-900 relative">
      {/* Insert JSON-LD FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-4 text-center">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            Got Questions?
          </span>
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Find clear answers regarding our medical services, doctor schedules, booking policies, and emergency care.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-transparent rounded-2xl border border-slate-200 overflow-hidden transition-all duration-300 shadow-sm hover:border-emerald-500/50"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer group"
                >
                  <span className="font-extrabold text-base sm:text-lg text-slate-900 group-hover:text-emerald-600 transition-colors pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full bg-slate-50 group-hover:bg-emerald-50 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-emerald-50 text-emerald-600" : "text-slate-500"
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Faq;