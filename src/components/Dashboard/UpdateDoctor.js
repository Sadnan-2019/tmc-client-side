import React, { useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

const UpdateDoctor = () => {
  const { doctorId } = useParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      speciality: "",
      qualifications: "",
      serviceOne: "",
      serviceTwo: "",
      rating: "",
      experience: "",
      patients: "",
    },
  });

  const currentDoctor = doctors.find((doc) => doc._id === doctorId);

  useEffect(() => {
    setLoading(true);
    fetch("https://tmc-server-side-theta.vercel.app/all-doctors")
      .then((response) => response.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setDoctors(list);

        const found = list.find((doc) => doc._id === doctorId);
        if (found) {
          const servicesArr = Array.isArray(found.services) ? found.services : [];
          reset({
            name: found.name || "",
            speciality: found.speciality || "",
            qualifications: found.qualifications || "",
            serviceOne: servicesArr[0] || "",
            serviceTwo: servicesArr[1] || "",
            rating: found.rating ?? "",
            experience: found.experience || "",
            patients: found.patients || "",
          });
          setPreviewImage(found.imageUrl || "");
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching doctors:", error);
        toast.error("Failed to load doctor details.");
        setLoading(false);
      });
  }, [doctorId, reset]);

  useEffect(() => {
    return () => {
      if (previewImage && previewImage.startsWith("blob:")) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const { ref: fileInputRef, ...fileRegister } = register("file", {
    validate: {
      imageType: (files) => {
        if (!files || files.length === 0) return true;
        return files[0].type.startsWith("image/") || "Please upload a valid image";
      },
      imageSize: (files) => {
        if (!files || files.length === 0) return true;
        return files[0].size <= 5 * 1024 * 1024 || "Image must be smaller than 5MB";
      },
      imageRequired: (files) => {
        if (files && files.length > 0) return true;
        return Boolean(currentDoctor?.imageUrl || previewImage) || "Image is required";
      },
    },
  });

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setPreviewImage(previewUrl);
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const formData = new FormData();

      // Basic Doctor Information
      formData.append("name", data.name.trim());
      formData.append("speciality", data.speciality.trim());
      formData.append("qualifications", data.qualifications.trim());

      // Specialty Tags
      const services = [data.serviceOne, data.serviceTwo]
        .map((service) => service?.trim())
        .filter(Boolean);
      formData.append("services", JSON.stringify(services));

      // Doctor Statistics
      const ratingValue =
        data.rating === "" || data.rating === null || Number.isNaN(Number(data.rating))
          ? ""
          : Number(data.rating);
      formData.append("rating", ratingValue);
      formData.append("experience", data.experience?.trim() || "");
      formData.append("patients", data.patients?.trim() || "");

      // Optional Replacement Image
      if (data.file?.[0]) {
        formData.append("file", data.file[0]);
      }

      const response = await axios.put(
        `https://tmc-server-side-theta.vercel.app/update-doctors/${doctorId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const responseData = response.data;
      const isUpdated =
        responseData?.success === true ||
        responseData?.acknowledged === true ||
        Boolean(responseData?.modifiedCount) ||
        Boolean(responseData?.matchedCount);

      if (!isUpdated) {
        throw new Error(responseData?.message || "Failed to update doctor");
      }

      console.log("========== UPDATED DOCTOR DATA ==========");
      console.log("Doctor ID:", doctorId);
      console.log("Formatted Payload:", {
        name: data.name.trim(),
        speciality: data.speciality.trim(),
        qualifications: data.qualifications.trim(),
        services,
        rating: ratingValue,
        experience: data.experience?.trim() || "",
        patients: data.patients?.trim() || "",
        file: data.file?.[0] || null,
      });
      console.log("Backend Response:", responseData);
      console.log("==========================================");

      toast.success(responseData?.message || "Doctor updated successfully!");

      // Keep local state in sync
      setDoctors((prev) =>
        prev.map((doc) =>
          doc._id === doctorId
            ? {
                ...doc,
                name: data.name.trim(),
                speciality: data.speciality.trim(),
                qualifications: data.qualifications.trim(),
                services,
                rating: ratingValue === "" ? null : ratingValue,
                experience: data.experience?.trim() || "",
                patients: data.patients?.trim() || "",
                imageUrl: responseData?.doctor?.imageUrl || previewImage || doc.imageUrl,
              }
            : doc
        )
      );
    } catch (error) {
      console.error("Doctor update error:", error);
      toast.error(
        error.response?.data?.message || error.message || "Failed to update doctor!"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 py-10 px-4 text-center text-slate-300">
        Loading doctor details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Update Doctor</h1>
          <p className="text-slate-400 mt-2">
            Update doctor details, specialty tags, statistics, and profile photo.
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
                {...register("name", { required: "Doctor name is required" })}
                type="text"
                placeholder="Enter doctor's full name"
                className="input input-bordered w-full bg-white text-black"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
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
                {...register("speciality", { required: "Speciality is required" })}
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

            {/* Current / Preview Image */}
            {(previewImage || currentDoctor?.imageUrl) && (
              <div className="form-control w-full mb-5">
                <label className="label">
                  <span className="label-text text-white font-medium">
                    Current / Preview Image
                  </span>
                </label>
                <img
                  src={previewImage || currentDoctor?.imageUrl}
                  alt={currentDoctor?.name || "Doctor preview"}
                  className="object-cover object-center h-44 w-44 rounded-2xl border border-slate-600"
                />
              </div>
            )}

            {/* Doctor Image */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text text-white font-medium">
                  Replace Doctor Image
                </span>
              </label>
              <input
                {...fileRegister}
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  fileRegister.onChange(e);
                  handleImageChange(e);
                }}
                className="file-input file-input-bordered w-full bg-white text-black"
              />
              <p className="text-xs text-slate-400 mt-2">
                Leave empty to keep the existing image. JPG, JPEG, PNG or WebP (max 5MB).
              </p>
              {errors.file && (
                <p className="text-red-400 text-sm mt-1">{errors.file.message}</p>
              )}
            </div>
          </div>

          {/* SECTION 2: Specialty Tags */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-5 border-b border-slate-700 pb-3">
              Specialty / Treatment Tags
            </h2>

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

            <div className="form-control w-full mb-5">
              <label className="label">
                <span className="label-text text-white">Rating (Out of 5)</span>
              </label>
              <input
                {...register("rating", {
                  min: { value: 0, message: "Rating cannot be below 0" },
                  max: { value: 5, message: "Rating cannot exceed 5" },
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
                <p className="text-red-400 text-sm mt-1">{errors.rating.message}</p>
              )}
            </div>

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

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text text-white">Number of Patients</span>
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
              disabled={submitting}
              className="btn w-full bg-emerald-600 hover:bg-emerald-700 border-none text-white text-base disabled:opacity-60"
            >
              {submitting ? "Updating Doctor..." : "Save Doctor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateDoctor;
