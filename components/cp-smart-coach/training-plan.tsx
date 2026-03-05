"use client"

const weeks = [
  { label: "Week 1: Easy Topics", color: "bg-[#4a7ac7]" },
  { label: "Week 2: Graphs", color: "bg-[#5c6bc0]" },
  { label: "Week 3: DP + Geometry", color: "bg-[#7e57c2]" },
  { label: "Mixed Practice", color: "bg-[#6a3fa0]" },
]

export function TrainingPlan() {
  return (
    <div className="px-6 pt-4 pb-6">
      <h2 className="text-lg font-bold text-foreground mb-3">30-Day Training Plan:</h2>
      <div className="flex rounded-lg overflow-hidden">
        {weeks.map((week) => (
          <div
            key={week.label}
            className={`${week.color} flex-1 px-2 py-2.5 text-center text-xs md:text-sm font-semibold text-white leading-tight`}
          >
            {week.label}
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-sm text-muted-foreground">
        {"Estimated Time: "}
        <span className="font-bold text-foreground">{"2 - 3 hrs/day"}</span>
      </p>
    </div>
  )
}
