"use client"

import { useState } from "react"
import { Wand2 } from "lucide-react"
import { useFormState, useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { courses } from "@/lib/data"
import type { Course } from "@/lib/types"
import CourseCard from "../course-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Label } from "../ui/label"
import { Skeleton } from "../ui/skeleton"

async function getRecommendations(
  prevState: any,
  formData: FormData
): Promise<{ courses: Course[] | null; error: string | null }> {
  const learningGoals = formData.get("learningGoals")
  if (!learningGoals || typeof learningGoals !== "string" || learningGoals.length < 10) {
    return { courses: null, error: "Please describe your learning goals in more detail (min. 10 characters)." }
  }

  // AI Logic simulation
  // In a real app, this would be an API call to a GenAI model.
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Simulate returning a random selection of 3 courses
  const shuffled = [...courses].sort(() => 0.5 - Math.random())
  const recommendedCourses = shuffled.slice(0, 3)

  return { courses: recommendedCourses, error: null }
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="lg" disabled={pending}>
      {pending ? (
        "Thinking..."
      ) : (
        <>
          <Wand2 className="mr-2 h-5 w-5" /> Get Recommendations
        </>
      )}
    </Button>
  )
}

export default function CourseRecommender() {
  const [state, formAction] = useFormState(getRecommendations, { courses: null, error: null })
  const { pending } = useFormStatus()


  return (
    <div className="container px-4 md:px-6">
      <Card className="w-full max-w-3xl mx-auto shadow-lg">
        <CardHeader className="text-center">
          <Wand2 className="mx-auto h-10 w-10 text-primary" />
          <CardTitle className="text-3xl font-bold font-headline mt-2">AI Course Recommender</CardTitle>
          <CardDescription className="text-lg">
            Tell us your goals, and our AI will suggest the perfect courses for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="learning-goals" className="text-base">What do you want to learn or achieve?</Label>
              <Textarea
                id="learningGoals"
                name="learningGoals"
                placeholder="e.g., 'I want to learn how to raise venture capital for my tech startup' or 'I need to improve my digital marketing skills to grow my e-commerce store.'"
                rows={4}
              />
               {state.error && <p className="text-sm text-destructive">{state.error}</p>}
            </div>
            <div className="text-center">
              <SubmitButton />
            </div>
          </form>

            {(pending || state.courses) && <div className="mt-8 pt-8 border-t">
                <h3 className="text-2xl font-bold font-headline text-center mb-6">
                    {pending ? "Finding Your Courses..." : "Here are your recommended courses:"}
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {pending ? (
                        <>
                            <Skeleton className="h-96 w-full" />
                            <Skeleton className="h-96 w-full" />
                            <Skeleton className="h-96 w-full" />
                        </>
                    ) : (
                        state.courses?.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))
                    )}
                </div>
            </div>}
        </CardContent>
      </Card>
    </div>
  )
}
