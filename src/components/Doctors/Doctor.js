import React from "react";
import whatsapp from "../../assets/images/whatsapp.png";
const Doctor = ({ doctor }) => {
  // const { name, speciality, imageUrl } = doctor;
  const {
    name,
    speciality,
    imageUrl,
    qualifications,
    rating,
    experience,
    patients,
    services,
  } = doctor;

  const tagColors = [
    "bg-[#156B82] text-[#EEF2F6]",
    "bg-[#156B82] text-[#EEF2F6]",
    "bg-[#BFE5F4] text-[#32677E]",
    "bg-[#F7D9E7] text-[#99546D]",
  ];
  return (
    <div>
      <div className="h-full">
        <div className="h-full min-h-[430px] bg-[#09573c25] rounded-[22px] p-4 shadow-[0_8px_30px_rgba(31,49,88,0.07)] hover:shadow-[0_12px_35px_rgba(31,49,88,0.12)] transition-all duration-300 flex flex-col">
          {/* Doctor Image */}
          <div className="w-full h-[168px] sm:h-[170px] overflow-hidden rounded-[17px] bg-[#EEF2F6]">
            <img
              src={imageUrl}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Doctor Name & Specialty */}
          <div className="mt-4">
            <h3 className="text-[19px] font-semibold text-[#292929] leading-tight">
              {name}
            </h3>

            <p className="text-[14px] font-medium text-[#333333] mt-1.5">
              {speciality}
            </p>

            {qualifications && (
              <p className="text-[11px] text-[#536078] mt-1.5">
                {qualifications}
              </p>
            )}
          </div>

          {/* Specialty Tags */}
          <div className="flex flex-wrap gap-2 mt-5">
            {Array.isArray(services) &&
              services.slice(0, 2).map((service, index) => (
                <span
                  key={index}
                  className={`inline-flex items-center px-3 py-2 rounded-full text-[10px]  font-medium ${
                    tagColors[index % tagColors.length]
                  }`}
                >
                  {service}
                </span>
              ))}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-4">
            {rating != null && (
              <>
                <div className="w-9 h-9 rounded-xl bg-[#156B82] flex items-center justify-center">
                  <span className="text-[#F1FBFD] text-xl">★</span>
                </div>

                <div>
                  <p className="text-[10px] text-[#156B82]">Rating</p>

                  <p className="text-[11px] font-semibold text-[#156B82]">
                    {rating} out of 5
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Experience & Patients */}
          <div className="mt-auto pt-4 flex items-center gap-3">
            {experience && (
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-[#F1FBFD] flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#156B82]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18M10 12v2h4v-2" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <p className="text-[12px] text-[#156B82]">Experience</p>
                  <p className="text-[11px] font-semibold text-[#156B82]">
                    {experience}
                  </p>
                </div>
              </div>
            )}

            {patients && (
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-[#F5F3FF] flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#156B82]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <p className="text-[12px] text-[#156B82]">Patients Treated</p>
                  <p className="text-[11px] font-semibold text-[#156B82]">
                    {patients}
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>



      </div>
    </div>
  );
};

export default Doctor;
