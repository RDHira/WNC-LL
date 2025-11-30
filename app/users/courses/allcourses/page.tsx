"use client";

import React, { useState } from "react";
import { allCourses } from "@/app/api/allcourses/route";

export default function AllCoursesPage() {
  // Pagination
  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate start & end index
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  // Slice 20 cards only
  const currentCards = allCourses.slice(startIndex, endIndex);

  // Total pages
  const totalPages = Math.ceil(allCourses.length / ITEMS_PER_PAGE);

  return (
    <section className="min-h-screen w-full bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-10">
          All <span className="text-orange-500 underline">Courses</span>
        </h1>

        {/* Grid 5 Columns */}
        <div className="
          grid 
          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
          lg:grid-cols-4 xl:grid-cols-5 
          gap-6
        ">
          {currentCards.map((course, index) => (
            <div
              key={index}
              className="
                relative bg-white border border-gray-300 shadow-md 
                rounded-2xl p-5 pb-16
                hover:shadow-2xl hover:border-orange-500 
                transition-all duration-300
              "
            >
              <h2 className="text-lg font-bold text-transparent bg-clip-text bg-linear-to-r from-green-600 to-orange-500 mb-2">
                {course.courseName}
              </h2>

              <p className="text-sm font-bold font-serif text-orange-950 mb-1">
                {/* <span className="font-semibold text-blue-600">University:</span>{" "} */}
                {course.university}
              </p>

              <p className="text-sm mb-1">
                <span className="font-semibold text-red-500">Country:</span>{" "}
                {course.country}
              </p>

              <p className="text-sm text-gray-700">
                <span className="font-semibold">Duration:</span>{" "}
                {course.duration}
              </p>

              <p className="text-sm text-gray-700">
                <span className="font-semibold">Course Fee:</span>{" "}
                {course.fee}
              </p>

              <button className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 text-sm font-medium rounded-lg text-white bg-linear-to-r from-orange-300 to-orange-500 shadow-md shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-300" >
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {/* <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`
              px-4 py-2 rounded-lg border 
              ${currentPage === 1 
                ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                : "bg-white hover:bg-gray-100"}
            `}
          >
            Previous
          </button>

          <span className="text-lg font-semibold">
            Page {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`
              px-4 py-2 rounded-lg border 
              ${currentPage === totalPages 
                ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                : "bg-white hover:bg-gray-100"}
            `}
          >
            Next
          </button>
        </div> */}

        {/* Pagination */}
<div className="flex items-center justify-center gap-6 mt-12">

  {/* Previous Button */}
  <button
    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
    disabled={currentPage === 1}
    className={`
      px-4 py-1 rounded-4xl font-medium transition 
      ${currentPage === 1 
        ? "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300" 
        : "bg-[#0c8e1b] text-white hover:bg-[#d16f0e]"}
    `}
  >
    ← Previous
  </button>

  {/* Page Number */}
  <span className="text-lg font-semibold text-[#082710]">
    Page {currentPage} / {totalPages}
  </span>

  {/* Next Button */}
  <button
    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
    disabled={currentPage === totalPages}
    className={`
      px-4 py-1 rounded-4xl font-medium transition
      ${currentPage === totalPages 
        ? "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300" 
        : "bg-[#0c8e1b] text-white hover:bg-[#d16f0e]"}
    `}
  >
    Next →
  </button>

</div>


      </div>
    </section>
  );
}
