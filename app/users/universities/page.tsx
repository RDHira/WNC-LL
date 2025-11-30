"use client";

import React, { useState } from "react";
import { universitiesData } from "@/app/api/universities/route";
import { Star } from "lucide-react";

export default function UniversitiesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; // 4x4 layout

  const totalPages = Math.ceil(universitiesData.length / itemsPerPage);

  const currentItems = universitiesData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <section className="max-w-7xl mx-auto py-10 px-4">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          Top <span className="text-orange-500 underline">Universities</span>
        </h2>
      </div>

      {/* 4×4 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-2">
        {currentItems.map((u, index) => {
          const perYear = Math.round(u.priceTotal / u.duration);

          return (
            <div
              key={index}
              className="bg-white font-arial shadow-xl rounded-xl border hover:border-orange-600 overflow-hidden hover:shadow-2xl transition-all"
            >
              {/* TOP */}
              <div className="flex p-4 gap-4 items-center">
                <img
                  src={u.logo}
                  className="w-16 h-16 rounded-full border shadow-sm"
                  alt={u.name}
                />
                <div>
                  <h2 className="text-lg font-semibold hover:text-orange-500 cursor-pointer">
                    {u.name}
                  </h2>
                  <p className="text-sm text-gray-500">{u.location}</p>

                  <div className="flex text-yellow-500 mt-1">
                    {Array.from({ length: u.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="#fbbf24" stroke="#fbbf24" />
                    ))}
                  </div>
                </div>
              </div>

              {/* BOTTOM */}
              <div className="px-4 pb-5">
                <p className="text-sm text-gray-500">Course Name</p>
                <p className="font-semibold hover:text-orange-500 cursor-pointer">
                  {u.course}
                </p>

                <div className="grid grid-cols-4 bg-gray-50 mt-4 p-2 rounded-xl text-sm gap-2">
                  <div className="text-center">
                    <p className="font-bold">{u.duration} yrs</p>
                    <p className="text-gray-500">Duration</p>
                  </div>

                  <div className="text-center">
                    <p className="font-bold">{u.degree}</p>
                    <p className="text-gray-500">Degree</p>
                  </div>

                  <div className="text-center">
                    <p className="font-bold">${perYear}</p>
                    <p className="text-gray-500">Per Year</p>
                  </div>

                  <div className="text-center">
                    <p className="font-bold">{u.rating} ⭐</p>
                    <p className="text-gray-500">Rating</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center md:justify-end gap-4 mt-10">
        <button
          onClick={handlePrev}
          className={`px-5 py-1 border rounded-2xl bg-green-100 hover:border-orange-300 ${
            currentPage === 1 ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          Prev
        </button>

        <span className="font-bold text-green-900 text-lg">
          {currentPage} / {totalPages}
        </span>

        <button
          onClick={handleNext}
          className={`px-5 py-1 border rounded-2xl bg-green-100 hover:border-orange-300 ${
            currentPage === totalPages ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          Next
        </button>
      </div>
    </section>
  );
}
