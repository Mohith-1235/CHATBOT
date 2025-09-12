// src/ai/flows/vaccination-schedule-information.ts
'use server';

/**
 * @fileOverview Provides vaccination schedules for children and adults.
 *
 * - getVaccinationSchedule - A function that retrieves vaccination schedules.
 * - VaccinationScheduleInput - The input type for the getVaccinationSchedule function.
 * - VaccinationScheduleOutput - The return type for the getVaccinationSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VaccinationScheduleInputSchema = z.object({
  ageGroup: z
    .enum(['child', 'adult'])
    .describe('The age group for which to retrieve the vaccination schedule.'),
  region: z.string().describe('The region for which to retrieve the vaccination schedule.'),
});
export type VaccinationScheduleInput = z.infer<typeof VaccinationScheduleInputSchema>;

const VaccinationScheduleOutputSchema = z.object({
  schedule: z.string().describe('The vaccination schedule for the specified age group and region.'),
  localAvailabilityDisclaimer: z.string().optional().describe("A disclaimer about the local availability of the vaccinations. Should suggest consulting another tool if local availability is not known."),
});
export type VaccinationScheduleOutput = z.infer<typeof VaccinationScheduleOutputSchema>;

export async function getVaccinationSchedule(input: VaccinationScheduleInput): Promise<VaccinationScheduleOutput> {
  return vaccinationScheduleFlow(input);
}

const vaccinationSchedulePrompt = ai.definePrompt({
  name: 'vaccinationSchedulePrompt',
  input: {schema: VaccinationScheduleInputSchema},
  output: {schema: VaccinationScheduleOutputSchema},
  prompt: `You are a knowledgeable healthcare assistant providing vaccination schedules for different age groups and regions.

  Provide the vaccination schedule for the following:
  Age Group: {{{ageGroup}}}
  Region: {{{region}}}

  If the local availability of a vaccination isn't specifically known, include the following disclaimer in the localAvailabilityDisclaimer field:
  "Please consult a local healthcare provider or use the availability check tool to confirm the availability of these vaccinations in your specific area."`,
});

const vaccinationScheduleFlow = ai.defineFlow(
  {
    name: 'vaccinationScheduleFlow',
    inputSchema: VaccinationScheduleInputSchema,
    outputSchema: VaccinationScheduleOutputSchema,
  },
  async input => {
    const {output} = await vaccinationSchedulePrompt(input);
    return output!;
  }
);
