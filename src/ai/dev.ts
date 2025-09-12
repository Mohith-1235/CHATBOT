import { config } from 'dotenv';
config();

import '@/ai/flows/symptom-checker.ts';
import '@/ai/flows/health-query-answering.ts';
import '@/ai/flows/vaccination-schedule-information.ts';
import '@/ai/flows/chatbot.ts';
