import React, { useEffect, useState } from "react";
import Pagination from "react-js-pagination";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const ManageDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [activePage, setActivePage] = useState(1);
  const itemsCountPerPage = 7;

  useEffect(() => {
    setLoading(true);
    fetch("https://tmc-server-side-theta.vercel.app/all-doctors")
      .then((res) => res.json())
      .then((data) => {
        setDoctors(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching doctors:", error);
        toast.error("Failed to load doctors.");
        setLoading(false);
      });
  }, []);

  const indexOfLastItem = activePage * itemsCountPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsCountPerPage;
  const currentItems = doctors.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const handleDoctorDelete = async (_id) => {
    const proceed = window.confirm("Are you sure you want to delete this doctor?");
    if (!proceed) return;

    setDeletingId(_id);
    try {
      // Optional FormData payload for endpoints that expect multipart/form-data
      const formData = new FormData();
      formData.append("id", _id);

      const url = `https://tmc-server-side-theta.vercel.app/doctor/${_id}`;
      const res = await fetch(url, {
        method: "DELETE",
        body: formData,
      });

      const data = await res.json();

      const isDeleted =
        res.ok &&
        (data?.deletedCount > 0 ||
          data?.success === true ||
          data?.acknowledged === true);

      if (!isDeleted) {
        throw new Error(data?.message || "Failed to delete doctor.");
      }

      const remaining = doctors.filter((doctor) => doctor._id !== _id);
      setDoctors(remaining);

      const totalPagesAfterDelete = Math.max(
        1,
        Math.ceil(remaining.length / itemsCountPerPage)
      );
      if (activePage > totalPagesAfterDelete) {
        setActivePage(totalPagesAfterDelete);
      }

      toast.success("Doctor deleted successfully!");
    } catch (error) {
      console.error("Error deleting doctor:", error);
      toast.error(error.message || "Could not delete doctor.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#157A90] via-[#160a2c] to-[#157A90] text-white p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-5">
          <h1 className="text-3xl sm:text-4xl font-bold text-white text-center sm:text-left">
            Doctor Details
          </h1>
          <Link
            to="/add-doctor"
            className="btn bg-emerald-600 hover:bg-emerald-700 border-none text-white self-center sm:self-auto"
          >
            Add New Doctor
          </Link>
        </div>

        <div className="overflow-x-auto bg-slate-900/70 border border-white/10 rounded-2xl shadow-xl">
          <table className="table w-full text-base">
            <thead className="text-white bg-slate-900/90">
              <tr className="text-sm sm:text-base">
                <th>Sl No</th>
                <th>Doctor Name</th>
                <th>Department</th>
                <th>Qualifications</th>
                <th>Services</th>
                <th>Rating</th>
                <th>Experience</th>
                <th>Patients</th>
                <th>Photo</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="10" className="text-center py-8 text-slate-300">
                    Loading doctors...
                  </td>
                </tr>
              ) : currentItems.length > 0 ? (
                currentItems.map((doctor, index) => {
                  const serialNumber = indexOfFirstItem + index + 1;
                  const servicesList = Array.isArray(doctor.services)
                    ? doctor.services.filter(Boolean)
                    : [];

                  return (
                    <tr key={doctor._id} className="hover:bg-white/5">
                      <th>{serialNumber}</th>
                      <td className="font-medium">{doctor.name || "-"}</td>
                      <td>{doctor.speciality || "-"}</td>
                      <td className="max-w-[200px] text-sm text-slate-200">
                        {doctor.qualifications || "-"}
                      </td>
                      <td>
                        {servicesList.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {servicesList.slice(0, 2).map((service, idx) => (
                              <span
                                key={idx}
                                className="   text-emerald-200  "
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>
                        {doctor.rating != null && doctor.rating !== ""
                          ? `${doctor.rating}/5`
                          : "-"}
                      </td>
                      <td>{doctor.experience || "-"}</td>
                      <td>{doctor.patients || "-"}</td>
                      <td>
                        <img
                          className="object-cover object-center h-12 w-12 rounded-full border border-white/20"
                          src={doctor.imageUrl}
                          alt={doctor.name || "Doctor"}
                        />
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Link
                            to={`update/${doctor._id}`}
                            className="btn btn-xs bg-sky-500 hover:bg-sky-600 border-none text-white"
                          >
                            EDIT
                          </Link>
                          <button
                            type="button"
                            disabled={deletingId === doctor._id}
                            onClick={() => handleDoctorDelete(doctor._id)}
                            className="btn btn-xs bg-rose-600 hover:bg-rose-700 border-none text-white disabled:opacity-60"
                          >
                            {deletingId === doctor._id ? "..." : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="10" className="text-center py-8 text-slate-300">
                    No doctors found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination-container mt-6 flex justify-center">
          <Pagination
            className="pagination"
            activePage={activePage}
            itemsCountPerPage={itemsCountPerPage}
            totalItemsCount={doctors.length}
            onChange={handlePageChange}
            itemClass="page-item"
            linkClass="page-link"
          />
        </div>
      </div>
    </div>
  );
};

export default ManageDoctor;
