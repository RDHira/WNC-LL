"use client";
import { motion } from "motion/react";
import { ImagesSlider } from "@/components/ui/images-slider";

export default function ImagesSliderDemo() {
  const images = [
    // "/images/std12.png",
    "https://ww1.oswego.edu/sites/default/files/styles/16x9_xl/public/2025-06/20220628_kearns_12_md_rtch.jpg?h=da92fc0b&itok=lE6Y0jyb",
    "https://images.unsplash.com/photo-1603573355706-3f15d98cf100?q=80&w=1029&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1623632306901-e509641e7191?q=80&w=1470&auto=format&fit=crop",
  ];
  return (
    <ImagesSlider className="h-70" images={images}>
      <motion.div
        initial={{
          opacity: 0,
          y: -80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="z-50 flex flex-col justify-center items-center"
      >
        <motion.p className="font-bold text-xl md:text-6xl text-center bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-400 py-4">
         <h1 className="text-3xl md:text-5xl font-bold mb-3">Dream Big, Fly Far with Worknest Consultancy</h1>
         <p className="max-w-4xl mx-auto text-sm md:text-xl mb-5">Worknest Consultancy helps students and professionals in Nepal achieve their dreams of studying abroad. From course selection to visa guidance, we're with you every step of the way.</p>
        </motion.p>
        <button className="px-4 py-2 backdrop-blur-sm border bg-emerald-300/10 border-emerald-500/20 text-white mx-auto text-center rounded-full relative mt-4 hover:bg-green-200 hover:text-orange-400">
          <span className="cursor-pointer ext-xl uppercase font-serif font-semibold">Set Your Goal →</span>
          <div className="absolute inset-x-0  h-px -bottom-px bg-linear-to-r w-3/4 mx-auto from-transparent via-emerald-500 to-transparent" />
        </button>
      </motion.div>
    </ImagesSlider>
  );
}
