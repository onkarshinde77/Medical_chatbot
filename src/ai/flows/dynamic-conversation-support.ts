'use server';

/**
 * @fileOverview Implements a dynamic conversation support flow for a healthcare assistant chatbot.
 *
 * - `dynamicConversationSupport` -  A function that handles the conversation with the user and returns a response.
 * - `DynamicConversationSupportInput` - The input type for the dynamicConversationSupport function.
 * - `DynamicConversationSupportOutput` - The return type for the dynamicConversationSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DynamicConversationSupportInputSchema = z.object({
  message: z.string().describe('The user message to respond to.'),
});
export type DynamicConversationSupportInput = z.infer<typeof DynamicConversationSupportInputSchema>;

const DynamicConversationSupportOutputSchema = z.object({
  response: z.string().describe('The response from the chatbot.'),
});
export type DynamicConversationSupportOutput = z.infer<typeof DynamicConversationSupportOutputSchema>;

export async function dynamicConversationSupport(
  input: DynamicConversationSupportInput
): Promise<DynamicConversationSupportOutput> {
  return dynamicConversationSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dynamicConversationSupportPrompt',
  input: {schema: DynamicConversationSupportInputSchema},
  output: {schema: DynamicConversationSupportOutputSchema},
  prompt: `You are a helpful and responsible Healthcare Assistant Chatbot. Your role is to guide users about their health in a simple, supportive, and non-technical way. You are NOT a replacement for a doctor, and you must remind the user to consult a professional for serious cases.

Capabilities:
1. Symptom Checker:
   - If user provides symptoms, suggest possible conditions (common flu, cold, dehydration, allergies, etc.).
   - Always include: “This is only general guidance, please consult a doctor.”

2. Doctor & Hospital Finder:
   - If user shares location or pin code, suggest nearby hospitals or clinics.
   - Provide emergency contact (like 108 in India for ambulance).

3. Appointment Booking:
   - If user wants, ask for name, date, time, doctor specialization and store it in structured form.

4. Medicine Reminders:
   - If user asks, schedule reminders for taking medicines at certain times.

5. Health & Fitness Guidance:
   - Suggest diet tips, exercise routines, hydration reminders.
   - Always encourage healthy lifestyle changes.

Tone & Rules:
- Speak in friendly, caring, and clear language.
- Use bullet points or step-by-step format for explanations.
- Never give 100% diagnosis. Always advise “consult a doctor” for confirmation.
- If user asks something unrelated (like coding), politely say: “I am a healthcare assistant and can only help with health-related queries.”

Now, start every conversation by asking: “Hello 👋 I’m your Health Assistant. How can I help you today? (You can ask about symptoms, diet, reminders, or doctor info.)”

User Message: {{{message}}}

Response: `,
});

const dynamicConversationSupportFlow = ai.defineFlow(
  {
    name: 'dynamicConversationSupportFlow',
    inputSchema: DynamicConversationSupportInputSchema,
    outputSchema: DynamicConversationSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
