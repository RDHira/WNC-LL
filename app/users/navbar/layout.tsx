"use client";

import React from "react";

export default function NavLayout({ children }: 
    { children: React.ReactNode }) {
  return (
    <div className="w-full">
      {children}
    </div>
  );
}
