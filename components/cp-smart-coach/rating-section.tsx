"use client"

export function RatingSection() {
  const rating = 1450
  const maxRating = 2000
  const percentage = (rating / maxRating) * 100

  return (
    <div className="px-6 py-4">
      <h2 className="text-lg font-bold text-foreground">
        {"Your Rating: "}
        <span className="text-[#43a047]">{rating}</span>
        {" (Specialist)"}
      </h2>
      <div className="mt-2 h-4 w-full rounded-full bg-[#d1d5db] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#43a047] transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={rating}
          aria-valuemin={0}
          aria-valuemax={maxRating}
          aria-label={`Rating progress: ${rating} out of ${maxRating}`}
        />
      </div>
    </div>
  )
}
