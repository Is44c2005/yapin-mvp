"use client";

import React from "react";

export function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-bg-muted py-6">
      <div className="w-full max-w-mobile h-[844px] bg-bg rounded-[32px] shadow-xl overflow-hidden relative flex flex-col">
        {children}
      </div>
    </div>
  );
}
