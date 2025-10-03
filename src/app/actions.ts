
'use server';

import {
  dynamicConversationSupport,
  type DynamicConversationSupportInput,
} from '@/ai/flows/dynamic-conversation-support';
import {
  getPersonalizedHealthAdvice,
  type PersonalizedHealthAdviceInput,
} from '@/ai/flows/personalized-health-advice';
import {
  symptomCheckerGuidance,
  type SymptomCheckerInput,
} from '@/ai/flows/symptom-checker-guidance';

export async function getChatResponse(message: string) {
  if (!message) {
    return { success: false, error: 'Message cannot be empty.' };
  }
  try {
    const input: DynamicConversationSupportInput = { message };
    const result = await dynamicConversationSupport(input);
    return { success: true, response: result.response };
  } catch (error) {
    console.error('Error in getChatResponse:', error);
    return { success: false, error: "Sorry, I couldn't process your request right now." };
  }
}

export async function getSymptomGuidance(symptoms: string) {
  if (!symptoms) {
    return { success: false, error: 'Symptoms cannot be empty.' };
  }
  try {
    const input: SymptomCheckerInput = { symptoms };
    const result = await symptomCheckerGuidance(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in getSymptomGuidance:', error);
    return { success: false, error: "Sorry, I couldn't analyze the symptoms right now." };
  }
}

export async function getHealthAdvice(data: PersonalizedHealthAdviceInput) {
  try {
    const result = await getPersonalizedHealthAdvice(data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in getHealthAdvice:', error);
    return { success: false, error: "Sorry, I couldn't generate health advice right now." };
  }
}
