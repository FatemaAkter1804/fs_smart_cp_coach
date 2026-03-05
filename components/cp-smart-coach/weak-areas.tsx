"use client"

import { ChevronRight } from "lucide-react"

const weakAreas = [
  { label: "Dynamic Programming", color: "bg-[#ef9a3b] hover:bg-[#e08a2b]" },
  { label: "Graphs", color: "bg-[#e05252] hover:bg-[#d04242]" },
  { label: "Geometry", color: "bg-[#e05252] hover:bg-[#d04242]" },
]

export function WeakAreas() {
  return (
    <div className="px-6 py-3">
      <h2 className="text-lg font-bold text-foreground mb-3">Weak Areas:</h2>
      <div className="flex flex-wrap gap-3">
        {weakAreas.map((area) => (
          <button
            key={area.label}
            type="button"
            className={`${area.color} text-white font-semibold text-sm px-5 py-2 rounded-full inline-flex items-center gap-1.5 transition-colors cursor-pointer`}
          >
            {area.label}
            <ChevronRight className="h-4 w-4" />
          </button>
        ))}
      </div>
    </div>
  )
}
