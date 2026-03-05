"use client"

import { useState } from "react"

export function HandleInput() {
  const [handle, setHandle] = useState("")

  return (
    <div className="px-6 pt-5 pb-4">
      <label
        htmlFor="handle-input"
        className="block text-base font-semibold text-foreground mb-2"
      >
        Enter Your Handle:
      </label>
      <div className="flex gap-3">
        <input
          id="handle-input"
          type="text"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          placeholder="Your_Handle"
          className="flex-1 rounded-lg border border-border bg-card px-4 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
        />
        <button
          type="button"
          className="rounded-lg bg-[#4a7ac7] px-6 py-2.5 text-base font-semibold text-white hover:bg-[#3a6ab7] active:bg-[#2e5a9e] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4a7ac7]/50 cursor-pointer"
        >
          Analyze
        </button>
      </div>
    </div>
  )
}
