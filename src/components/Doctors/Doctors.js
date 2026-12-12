import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, UserCheck } from "lucide-react";
import Doctor from "./Doctor"; 
 

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [selectedDept, setSelectedDept] = useState("All");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const handleViewAllDoctors = () => {
    navigate("/alldoctorlist");
  };

  useEffect(() => {
    fetch(`https://tmc-server-side-theta.vercel.app/all-doctors`)
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
        setFilteredDoctors(data.slice(0, 6)); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching doctors:", err);
        setLoading(false);
      });
  }, []);

  const handleFilter = (department) => {
    setSelectedDept(department);
    if (department === "All") {
      setFilteredDoctors(doctors.slice(0, 6));
    } else {
      const filtered = doctors.filter(
        (doc) =>
          doc.department?.toLowerCase() === department.toLowerCase() ||
          doc.specialty?.toLowerCase().includes(department.toLowerCase()) ||
          doc.dept_name?.toLowerCase().includes(department.toLowerCase())
      );
      setFilteredDoctors(filtered);
    }
  };

  const departments = ["All", "Orthopedics", "Gynecology", "Nephrology", "Medicine"];

  return (
    <section className=" py-16 lg:py-24 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-emerald-600" />
            Expert Specialists
          </span>
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-slate-900">
            Our Doctors
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl">
            Consult with highly qualified specialist physicians and surgeons dedicated to providing exceptional patient care.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => handleFilter(dept)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedDept === dept
                  ? "bg-emerald-600 text-black shadow-lg shadow-emerald-600/20"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Loading State */}
      {/* Loading State */}
{loading ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="bg-white rounded-[22px] p-4 h-[440px] animate-pulse"
          >
            <div className="h-44 bg-slate-200 rounded-2xl mb-5" />
            <div className="h-5 bg-slate-200 rounded w-3/4 mb-3" />
            <div className="h-4 bg-slate-200 rounded w-1/2 mb-5" />
            <div className="h-8 bg-slate-200 rounded-full mb-5" />
            <div className="h-10 bg-slate-200 rounded mb-5" />
          </div>
        ))}
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">

        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <Doctor
              key={doctor._id || doctor.id}
              doctor={doctor}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12 bg-white rounded-2xl text-slate-500">
            No doctors found for this specialty right now.
          </div>
        )}

      </div>
    )}


        {/* View All Doctors Button */}
        <div className="pt-6 flex justify-center">
          <button
            onClick={handleViewAllDoctors}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white font-semibold rounded-full px-8 py-4 text-sm sm:text-base transition-all duration-300 shadow-xl group"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Doctors;