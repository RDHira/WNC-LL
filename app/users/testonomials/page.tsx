"use client";
 

import { testonomials } from "@/app/api/testonomials/route";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
 
export default function InfiniteMovingCardsDemo() {
  return (
    <div className="h-80 rounded-md flex flex-col antialiased bg-green-100 dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards items={testonomials} direction="right" speed="slow"/>
    </div>
  );
}
 

