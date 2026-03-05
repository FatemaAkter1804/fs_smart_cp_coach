import { DashboardHeader } from "@/components/cp-smart-coach/header"
import { HandleInput } from "@/components/cp-smart-coach/handle-input"
import { RatingSection } from "@/components/cp-smart-coach/rating-section"
import { WeakAreas } from "@/components/cp-smart-coach/weak-areas"
import { SuggestedProblems } from "@/components/cp-smart-coach/suggested-problems"
import { TrainingPlan } from "@/components/cp-smart-coach/training-plan"

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex items-start md:items-center justify-center px-4 py-8 md:py-12">
      <div className="w-full max-w-lg bg-card rounded-2xl shadow-lg shadow-[#3b4a6b]/10 overflow-hidden border border-border">
        <DashboardHeader />
        <HandleInput />
        <hr className="border-border mx-6" />
        <RatingSection />
        <WeakAreas />
        <SuggestedProblems />
        <hr className="border-border mx-6" />
        <TrainingPlan />
      </div>
    </main>
  )
}
