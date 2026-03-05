"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"

const problems = [
  { title: "Binary Search Basics", detail: "Practice problems covering binary search on arrays, answer, and matrices." },
  { title: "Minimum Spanning Tree", detail: "Kruskal's and Prim's algorithms with weighted graph problems." },
  { title: "Greedy Algorithms Practice", detail: "Activity selection, interval scheduling, and optimization problems." },
  { title: "2D Prefix Sums", detail: "Matrix subarray sum queries and optimization techniques." },
  { title: "DP Knapsack Problem", detail: "0/1 knapsack, unbounded knapsack, and related variants." },
]

export function SuggestedProblems() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  return (
    <div className="px-6 py-3">
      <h2 className="text-lg font-bold text-foreground mb-3">Suggested Problems:</h2>
      <div className="rounded-xl border border-border bg-card overflow-hidden divide-y divide-border">
        {problems.map((problem, index) => (
          <div key={problem.title}>
            <button
              type="button"
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-accent/60 transition-colors cursor-pointer"
              aria-expanded={expandedIndex === index}
            >
              <ChevronRight
                className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                  expandedIndex === index ? "rotate-90" : ""
                }`}
              />
              <span className="text-base font-medium text-foreground">
                {problem.title}
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ${
                expandedIndex === index ? "max-h-32" : "max-h-0"
              }`}
            >
              <p className="px-11 pb-3 text-sm text-muted-foreground leading-relaxed">
                {problem.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-6 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
        >
          View All 40 Problems
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
