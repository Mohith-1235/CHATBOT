// src/ai/flows/health-query-answering.ts
'use server';

/**
 * @fileOverview A health query answering AI agent.
 *
 * - healthQueryAnswering - A function that handles the health query answering process.
 * - HealthQueryAnsweringInput - The input type for the healthQueryAnswering function.
 * - HealthQueryAnsweringOutput - The return type for the healthQueryAnswering function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthQueryAnsweringInputSchema = z.object({
  query: z.string().describe('The health-related question from the user.'),
  language: z.string().describe('The preferred language of the user.'),
});

export type HealthQueryAnsweringInput = z.infer<typeof HealthQueryAnsweringInputSchema>;

const HealthQueryAnsweringOutputSchema = z.object({
  answer: z.string().describe('The answer to the health-related question in the user specified language.'),
});

export type HealthQueryAnsweringOutput = z.infer<typeof HealthQueryAnsweringOutputSchema>;

export async function healthQueryAnswering(input: HealthQueryAnsweringInput): Promise<HealthQueryAnsweringOutput> {
  return healthQueryAnsweringFlow(input);
}

const healthQueryAnsweringPrompt = ai.definePrompt({
  name: 'healthQueryAnsweringPrompt',
  input: {schema: HealthQueryAnsweringInputSchema},
  output: {schema: HealthQueryAnsweringOutputSchema},
  prompt: `You are a multilingual AI chatbot designed to provide information about preventive healthcare and disease symptoms.

  Respond to the following health-related question in the user's preferred language:

  Question: {{{query}}}

  Language: {{{language}}}

  Ensure the answer is accurate, understandable, and relevant to the user's query.  Focus on providing helpful information and avoid giving medical advice.
  If the question is ambiguous, ask for more information.  If you cannot answer the question, say so.
  `,
});

const healthQueryAnsweringFlow = ai.defineFlow(
  {
    name: 'healthQueryAnsweringFlow',
    inputSchema: HealthQueryAnsweringInputSchema,
    outputSchema: HealthQueryAnsweringOutputSchema,
  },
  async input => {
    const {output} = await healthQueryAnsweringPrompt(input);
    return output!;
  }
);
