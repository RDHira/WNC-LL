"use client";

import React, { useState } from "react";
import { destinationsData } from "@/app/api/countries/route";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function Destinations() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(destinationsData.length / itemsPerPage);

  // Slice for visible cards
  const currentItems = destinationsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const bookNow = (country: string) => {
    console.log("Selected:", country);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <section id="destinations" className="max-w-7xl mx-auto py-2 px-4">
      {/* Header */}
      <div className="mb-6 animate-fade-in">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Top <span className="text-orange-400 underline">Countries</span>
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {currentItems.map((item, index) => (
          <div
            key={index}
            className="group relative rounded-lg shadow-lg overflow-hidden transform 
            transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 
            animate-slide-up bg-destination"
            style={{
              backgroundImage: `url('${item.image}')`,
              animationDelay: "0.1s",
            }}
          >
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-all duration-300"></div>

            <div className="relative p-4 text-white">
              <img
                src={item.flag}
                alt={`${item.name} Flag`}
                className="w-12 h-12 mb-2 rounded-full shadow"
              />

              <h3 className="text-3xl font-bold mb-2">{item.code}</h3>

              <h4 className="text-3xl text-orange-600 font-bold mb-6 text-center uppercase">
                {item.name}
              </h4>

              <span className="font-semibold rounded-full px-5 py-1 cursor-pointer">
                {item.tagline}
              </span>

              <div className="flex justify-end mt-8 space-x-1 text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fa-solid fa-star"></i>
                ))}
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col justify-center items-center 
            text-center text-white px-6 opacity-0 group-hover:opacity-100 
            transition-opacity duration-500 bg-black/70">
              <button
                onClick={() => bookNow(item.name)}
                className="bg-green-600 hover:bg-orange-700 transition-colors duration-300 
                px-6 py-2 mt-6 rounded-full font-semibold"
              >
                Visit Our Universities
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <Pagination>
          <PaginationContent>
            {/* Previous */}
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={handlePrev}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>

            {/* Page Numbers */}
            {[...Array(totalPages)].map((_, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  href="#"
                  onClick={() => setCurrentPage(i + 1)}
                  isActive={currentPage === i + 1}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}

            {/* Ellipsis (if more pages) */}
            {totalPages > 5 && <PaginationEllipsis />}

            {/* Next */}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={handleNext}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </section>
  );
}
