"use client";
import React from "react";
import { Star } from "lucide-react";
// import { Button } from "@/components/ui/button";
import { courses } from "@/app/api/courses/route";



// ⭐ Convert rating into stars
const getStars = (rating: number) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <Star
        key={i}
        size={18}
        className="text-yellow-500 fill-yellow-500"
      />
    );
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <Star
        key={i + 10}
        size={18}
        className="text-gray-300"
      />
    );
  }

  return stars;
};

export default function CoursesSection() {
  return (
    <section className="w-full py-6 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-left mb-6 text-gray-800">
          Most Popular <span className="text-orange-400 underline">Courses</span>
        </h2>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-200 
                         hover:shadow-2xl hover:border-green-600 transition-all duration-300 group"
            >
              {/* Gradient top border */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-linear-to-r from-green-500 to-orange-500"></div>

              <div className="flex flex-col h-full relative">
                {/* Left Content */}
                <div className="p-6 pr-20">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-green-600 transition">
                    {course.courseName}
                  </h3>

                  <p className="text-sm text-orange-800 group-hover:text-gray-900 font-bold mb-4">{course.university}</p>

                  <div className="space-y-2 text-sm text-gray-700">
                    <p><span className="font-medium">Faculty:</span> {course.faculty}</p>
                    <p><span className="font-medium">Level:</span> {course.level}</p>
                    <p><span className="font-medium">Duration:</span> {course.duration}</p>
                    <p><span className="font-medium">Price:</span> {course.price}</p>
                  </div>

                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-1 mt-4">
                    {getStars(course.rating)}
                    <span className="ml-2 font-semibold text-gray-900">
                      {course.rating.toFixed(1)}
                    </span>
                  </div>

                  {/* Apply Button */}
                  <button
                    className="w-full mt-6 bg-linear-to-r from-green-600 to-orange-500 text-white py-2 rounded-xl font-medium hover:opacity-90 transition" >
                   Apply Now
                  </button>
                </div>

                {/* Student Image (Right Side) */}
                <img
                  src={course.img}
                  alt="student" className="absolute right-4 top-1/2 -translate-y-1/2 w-24 h-48 sm:w-28 
                          opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 pointer-events-none"/>
              </div>
            </div>
          ))}
        </div>

        {/* View All Courses Button */}
        <div className="flex justify-center my-8">
          <button className="px-6 py-4 bg-green-600 text-white rounded-4xl text-xl font-semibold cursor-pointer hover:bg-orange-700 transition">
            View All Courses
          </button>

          {/* <Button borderRadius="1.75rem" className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800">
        Borders are cool
      </Button> */}


        </div>
      </div>
    </section>
  );
}
