'use server';

import { ideAssistant } from '@/ai/flows/ide-assistance';

export async function getIdeSuggestions(code: string) {
  try {
    if (!code) {
      return { error: 'Project code is empty. Please enter some code in the editor.' };
    }

    const result = await ideAssistant({ projectCode: code });
    if (!result.suggestions || result.suggestions.length === 0) {
      return { suggestions: ['No specific suggestions found. Try adding more code for better analysis.'] };
    }
    return { suggestions: result.suggestions };
  } catch (error) {
    console.error(error);
    return { error: 'An error occurred while getting IDE suggestions. Please try again.' };
  }
}
