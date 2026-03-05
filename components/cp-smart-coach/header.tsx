"use client"

import { GraduationCap, Code } from "lucide-react"

export function DashboardHeader() {
  return (
    <div className="bg-[#3b4a6b] rounded-t-2xl px-6 py-5 flex items-center justify-between">
      <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
        CP Smart Coach
      </h1>
      <div className="relative">
        <GraduationCap className="h-10 w-10 text-[#b0bec5]" strokeWidth={1.5} />
        <Code className="h-5 w-5 text-[#90caf9] absolute bottom-0 right-0 translate-x-1 translate-y-0.5" strokeWidth={2} />
      </div>
    </div>
  )
}
