'use server';

import {
  chatbot,
  type ChatbotInput,
  type ChatbotOutput,
} from '@/ai/flows/chatbot';
import {
  healthQueryAnswering,
  type HealthQueryAnsweringInput,
  type HealthQueryAnsweringOutput,
} from '@/ai/flows/health-query-answering';
import {
  symptomChecker,
  type SymptomCheckerInput,
  type SymptomCheckerOutput,
} from '@/ai/flows/symptom-checker';
import {
  getVaccinationSchedule,
  type VaccinationScheduleInput,
  type VaccinationScheduleOutput,
} from '@/ai/flows/vaccination-schedule-information';

export async function handleSymptomCheck(
  input: SymptomCheckerInput
): Promise<{ data: SymptomCheckerOutput | null; error: string | null }> {
  try {
    const output = await symptomChecker(input);
    return { data: output, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: errorMessage };
  }
}

export async function handleHealthQuery(
  input: HealthQueryAnsweringInput
): Promise<{ data: HealthQueryAnsweringOutput | null; error: string | null }> {
  try {
    const output = await healthQueryAnswering(input);
    return { data: output, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: errorMessage };
  }
}

export async function handleVaccinationSchedule(
  input: VaccinationScheduleInput
): Promise<{ data: VaccinationScheduleOutput | null; error: string | null }> {
  try {
    const output = await getVaccinationSchedule(input);
    return { data: output, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: errorMessage };
  }
}

export async function handleChat(
  input: ChatbotInput
): Promise<{ data: ChatbotOutput | null; error: string | null }> {
  try {
    const output = await chatbot(input);
    return { data: output, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { data: null, error: errorMessage };
  }
}
