'use server';

/**
 * @fileOverview An IDE Integration Assistant AI agent.
 *
 * - ideAssistant - A function that handles the IDE assistance process.
 * - IdeAssistantInput - The input type for the ideAssistant function.
 * - IdeAssistantOutput - The return type for the ideAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdeAssistantInputSchema = z.object({
  projectCode: z
    .string()
    .describe(
      'The project code for the app, in its entirety, as a string. Include as much context as possible.'
    ),
});
export type IdeAssistantInput = z.infer<typeof IdeAssistantInputSchema>;

const IdeAssistantOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of IDE options and suggestions based on the project code.'),
});
export type IdeAssistantOutput = z.infer<typeof IdeAssistantOutputSchema>;

export async function ideAssistant(input: IdeAssistantInput): Promise<IdeAssistantOutput> {
  return ideAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ideAssistantPrompt',
  input: {schema: IdeAssistantInputSchema},
  output: {schema: IdeAssistantOutputSchema},
  prompt: `You are an expert AI assistant specializing in suggesting IDE options based on project code.

You will use the project code to suggest relevant IDE options and features that can help the user efficiently build and debug their app.

Project Code: {{{projectCode}}}`,
});

const ideAssistantFlow = ai.defineFlow(
  {
    name: 'ideAssistantFlow',
    inputSchema: IdeAssistantInputSchema,
    outputSchema: IdeAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
