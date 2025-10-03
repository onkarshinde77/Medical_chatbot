'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized health advice to users.
 *
 * The flow takes user inputs related to their health and lifestyle and uses an AI model to generate tailored
 * recommendations for diet, exercise, and hydration. The flow includes input and output schemas for
 * data validation and type safety.
 *
 * - `getPersonalizedHealthAdvice`: A function that takes `PersonalizedHealthAdviceInput` and returns `PersonalizedHealthAdviceOutput`.
 * - `PersonalizedHealthAdviceInput`: The input type for the `getPersonalizedHealthAdvice` function.
 * - `PersonalizedHealthAdviceOutput`: The return type for the `getPersonalizedHealthAdvice` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedHealthAdviceInputSchema = z.object({
  age: z.number().describe('The user\'s age.'),
  gender: z.string().describe('The user\'s gender (male or female).'),
  activityLevel: z
    .string()
    .describe(
      'The user\'s activity level (sedentary, lightly active, moderately active, very active, extra active).' + 
      'Sedentary: spends most of the day sitting (e.g., office worker). Lightly Active: Walks for 1.5-3 miles per day at a slow pace. Moderately Active: Walks for 3-6 miles per day at a normal pace. Very Active: Walks for 6-9 miles per day at a fast pace. Extra Active: Walks for 9+ miles per day, with added activity such as manual labor.'
    ),
  dietaryPreferences: z
    .string()
    .describe('The user\'s dietary preferences (e.g., vegetarian, vegan, gluten-free).'),
  healthConditions: z
    .string()
    .describe(
      'Any existing health conditions the user has (e.g., diabetes, high blood pressure).' + 
      'Multiple health conditions should be comma separated' 
    ),
  goals: z
    .string()
    .describe(
      'The user\'s health goals (e.g., weight loss, muscle gain, improved energy levels).'),
});
export type PersonalizedHealthAdviceInput = z.infer<typeof PersonalizedHealthAdviceInputSchema>;

const PersonalizedHealthAdviceOutputSchema = z.object({
  dietTips: z.string().describe('Personalized diet tips for the user.'),
  exerciseRoutine: z.string().describe('A personalized exercise routine for the user.'),
  hydrationReminder: z.string().describe('Personalized hydration reminders for the user.'),
});
export type PersonalizedHealthAdviceOutput = z.infer<typeof PersonalizedHealthAdviceOutputSchema>;

export async function getPersonalizedHealthAdvice(
  input: PersonalizedHealthAdviceInput
): Promise<PersonalizedHealthAdviceOutput> {
  return personalizedHealthAdviceFlow(input);
}

const personalizedHealthAdvicePrompt = ai.definePrompt({
  name: 'personalizedHealthAdvicePrompt',
  input: {schema: PersonalizedHealthAdviceInputSchema},
  output: {schema: PersonalizedHealthAdviceOutputSchema},
  prompt: `You are a personal health advisor. Based on the user's information, provide personalized diet tips, an exercise routine, and hydration reminders. Be friendly and encouraging.

  Here is some information about the user:
  - Age: {{{age}}}
  - Gender: {{{gender}}}
  - Activity Level: {{{activityLevel}}}
  - Dietary Preferences: {{{dietaryPreferences}}}
  - Health Conditions: {{{healthConditions}}}
  - Goals: {{{goals}}}

  Follow the following format for each of the dietTips, exerciseRoutine, and hydrationReminder responses:
  - Start with a title (e.g. "Diet Tips:")
  - Follow with a brief explanation
  - Then write a bulleted list of the tips.
  `,
});

const personalizedHealthAdviceFlow = ai.defineFlow(
  {
    name: 'personalizedHealthAdviceFlow',
    inputSchema: PersonalizedHealthAdviceInputSchema,
    outputSchema: PersonalizedHealthAdviceOutputSchema,
  },
  async input => {
    const {output} = await personalizedHealthAdvicePrompt(input);
    return output!;
  }
);
