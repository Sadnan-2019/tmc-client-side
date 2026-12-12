import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const MyReview = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Basic Doctor Information
      formData.append("name", data.name);
      formData.append("speciality", data.speciality);
      formData.append("qualifications", data.qualifications);

      // Doctor Image
      formData.append("file", data.file[0]);

      // Specialty Tags
      const services = [
        data.serviceOne,
        data.serviceTwo,
      ].filter((service) => service && service.trim() !== "");

      formData.append("services", JSON.stringify(services));

      // Additional Doctor Information
      const ratingValue = Number.isNaN(data.rating) ? "" : data.rating ?? "";
      const experienceValue = data.experience || "";
      const patientsValue = data.patients || "";

      formData.append("rating", ratingValue);
      formData.append("experience", experienceValue);
      formData.append("patients", patientsValue);

      // API Request
      const response = await fetch(
        "https://tmc-server-side-theta.vercel.app/doctors",
        {
          method: "POST",
          body: formData,
        }
      );

      const responseData = await response.json();

      const isSaved =
        responseData.success === true ||
        responseData.acknowledged === true ||
        Boolean(responseData.insertedId);

      if (!response.ok || !isSaved) {
        throw new Error(responseData.message || "Failed to save doctor");
      }

      // Console all submitted and saved data after submit succeeds
      console.log("========== SUBMITTED DOCTOR DATA ==========");
      console.log("Raw Form Data:", data);
      console.log("Formatted Doctor Payload:", {
        name: data.name,
        speciality: data.speciality,
        qualifications: data.qualifications,
        services,
        rating: ratingValue,
        experience: experienceValue,
        patients: patientsValue,
        file: data.file[0],
      });
      for (const [key, value] of formData.entries()) {
        console.log(`FormData [${key}]:`, value);
      }
      console.log("Backend Response:", responseData);
      console.log("==========================================");

      toast.success("Doctor saved successfully!");
      reset();
    } catch (error) {
      console.error("Doctor submission error:", error);
      toast.error(error.message || "Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Form Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Add New Doctor</h1>
          <p className="text-slate-400 mt-2">
            Add doctor details, qualifications and appointment information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
          className="bg-slate-800 border border-slate-700 rounded-2xl p-5 sm:p-8 shadow-xl"
        >
          {/* SECTION 1: Basic Information */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-5 border-b border-slate-700 pb-3">
              Basic Information
            </h2>

            {/* Doctor Name */}
            <div className="form-control w-full mb-5">
              <label className="label">
                <span className="label-text text-white font-medium">
                  Doctor Name *
                </span>
              </label>

              <input
                {...register("name", {
                  required: "Doctor name is required",
                })}
                type="text"
                placeholder="Enter doctor's full name"
                className="input input-bordered w-full bg-white text-black"
              />

              {errors.name && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Speciality */}
            <div className="form-control w-full mb-5">
              <label className="label">
                <span className="label-text text-white font-medium">
                  Speciality / Designation *
                </span>
              </label>

              <input
                {...register("speciality", {
                  required: "Speciality is required",
                })}
                type="text"
                placeholder="Example: Orthopedic Surgeon"
                className="input input-bordered w-full bg-white text-black"
              />

              {errors.speciality && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.speciality.message}
                </p>
              )}
            </div>

            {/* Qualifications */}
            <div className="form-control w-full mb-5">
              <label className="label">
                <span className="label-text text-white font-medium">
                  Qualifications *
                </span>
              </label>

              <textarea
                {...register("qualifications", {
                  required: "Doctor qualifications are required",
                })}
                placeholder="Example: MBBS, MS (Orthopedics)"
                rows="3"
                className="textarea textarea-bordered w-full bg-white text-black"
              />

              {errors.qualifications && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.qualifications.message}
                </p>
              )}
            </div>

            {/* Doctor Image */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text text-white font-medium">
                  Doctor Image *
                </span>
              </label>

              <input
                {...register("file", {
                  required: "Doctor image is required",
                  validate: {
                    imageType: (files) =>
                      (files?.[0] && files[0].type.startsWith("image/")) ||
                      "Please upload a valid image",
                    imageSize: (files) =>
                      (files?.[0] && files[0].size <= 5 * 1024 * 1024) ||
                      "Image must be smaller than 5MB",
                  },
                })}
                type="file"
                accept="image/*"
                className="file-input file-input-bordered w-full bg-white text-black"
              />

              <p className="text-xs text-slate-400 mt-2">
                Upload JPG, JPEG, PNG or WebP. Maximum size 5MB.
              </p>

              {errors.file && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.file.message}
                </p>
              )}
            </div>
          </div>

          {/* SECTION 2: Specialty Tags */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-5 border-b border-slate-700 pb-3">
              Specialty / Treatment Tags
            </h2>

            <p className="text-sm text-slate-400 mb-4">
              Add up to two specialty tags displayed on the doctor card.
            </p>

            {/* Tag One */}
            <div className="form-control w-full mb-5">
              <label className="label">
                <span className="label-text text-white">Specialty Tag 1</span>
              </label>

              <input
                {...register("serviceOne")}
                type="text"
                placeholder="Example: Sports Injury"
                className="input input-bordered w-full bg-white text-black"
              />
            </div>

            {/* Tag Two */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text text-white">Specialty Tag 2</span>
              </label>

              <input
                {...register("serviceTwo")}
                type="text"
                placeholder="Example: Joint Treatment"
                className="input input-bordered w-full bg-white text-black"
              />
            </div>
          </div>

          {/* SECTION 3: Doctor Statistics */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-5 border-b border-slate-700 pb-3">
              Doctor Statistics
            </h2>

            {/* Rating */}
            <div className="form-control w-full mb-5">
              <label className="label">
                <span className="label-text text-white">Rating (Out of 5)</span>
              </label>

              <input
                {...register("rating", {
                  min: {
                    value: 0,
                    message: "Rating cannot be below 0",
                  },
                  max: {
                    value: 5,
                    message: "Rating cannot exceed 5",
                  },
                  valueAsNumber: true,
                })}
                type="number"
                min="0"
                max="5"
                step="0.1"
                placeholder="Example: 4.8"
                className="input input-bordered w-full bg-white text-black"
              />

              {errors.rating && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.rating.message}
                </p>
              )}
            </div>

            {/* Experience */}
            <div className="form-control w-full mb-5">
              <label className="label">
                <span className="label-text text-white">Experience</span>
              </label>

              <input
                {...register("experience")}
                type="text"
                placeholder="Example: 10+ years"
                className="input input-bordered w-full bg-white text-black"
              />
            </div>

            {/* Patients */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text text-white">
                  Number of Patients
                </span>
              </label>

              <input
                {...register("patients")}
                type="text"
                placeholder="Example: 2000+"
                className="input input-bordered w-full bg-white text-black"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="btn w-full bg-emerald-600 hover:bg-emerald-700 border-none text-white text-base"
            >
              Save Doctor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MyReview;
