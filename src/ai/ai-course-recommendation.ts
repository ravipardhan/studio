'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending courses to users based on their browsing history and learning goals.
 *
 * - `recommendCourses` - A function that takes a user's browsing history and learning goals and returns a list of recommended courses.
 * - `RecommendCoursesInput` - The input type for the `recommendCourses` function.
 * - `RecommendCoursesOutput` - The output type for the `recommendCourses` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCoursesInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe('A summary of the user browsing history on the website.'),
  learningGoals: z
    .string()
    .describe('A description of the user stated learning goals.'),
  availableCourses: z
    .string()
    .describe('A description of the courses currently available on the platform.'),
});
export type RecommendCoursesInput = z.infer<typeof RecommendCoursesInputSchema>;

const RecommendCoursesOutputSchema = z.object({
  recommendedCourses: z
    .string()
    .describe('A list of recommended courses tailored to the user needs.'),
});
export type RecommendCoursesOutput = z.infer<typeof RecommendCoursesOutputSchema>;

export async function recommendCourses(input: RecommendCoursesInput): Promise<RecommendCoursesOutput> {
  return recommendCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCoursesPrompt',
  input: {schema: RecommendCoursesInputSchema},
  output: {schema: RecommendCoursesOutputSchema},
  prompt: `You are an AI assistant specialized in recommending courses to users based on their browsing history and learning goals.

  Given the following browsing history, learning goals, and available courses, recommend the most relevant courses to the user.

  Browsing History: {{{browsingHistory}}}
  Learning Goals: {{{learningGoals}}}
  Available Courses: {{{availableCourses}}}

  Please provide a concise list of recommended courses, explaining why each course is a good fit for the user.
  `,
});

const recommendCoursesFlow = ai.defineFlow(
  {
    name: 'recommendCoursesFlow',
    inputSchema: RecommendCoursesInputSchema,
    outputSchema: RecommendCoursesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
