import {
  ClipboardCheck,
  MessageCircle,
  Stethoscope,
  Syringe,
} from 'lucide-react';

import { Chatbot } from '@/components/features/chatbot';
import { HealthQuery } from '@/components/features/health-query';
import { OutbreakAlerts } from '@/components/features/outbreak-alerts';
import { SmsInfo } from '@/components/features/sms-info';
import { SymptomChecker } from '@/components/features/symptom-checker';
import { VaccinationSchedule } from '@/components/features/vaccination-schedule';
import { AppHeader } from '@/components/layout/header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="container flex-1 p-4 py-8 md:p-8">
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
          <div className="lg:col-span-2">
            <Tabs defaultValue="symptom-checker" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-secondary/50">
                <TabsTrigger value="symptom-checker">
                  <Stethoscope className="mr-2 h-4 w-4" />
                  Symptom Checker
                </TabsTrigger>
                <TabsTrigger value="health-query">
                  <ClipboardCheck className="mr-2 h-4 w-4" />
                  Health Query
                </TabsTrigger>
                <TabsTrigger value="vaccination-schedule">
                  <Syringe className="mr-2 h-4 w-4" />
                  Vaccine Schedule
                </TabsTrigger>
                <TabsTrigger value="chatbot">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chatbot
                </TabsTrigger>
              </TabsList>
              <TabsContent value="symptom-checker" className="mt-6">
                <SymptomChecker />
              </TabsContent>
              <TabsContent value="health-query" className="mt-6">
                <HealthQuery />
              </TabsContent>
              <TabsContent value="vaccination-schedule" className="mt-6">
                <VaccinationSchedule />
              </TabsContent>
              <TabsContent value="chatbot" className="mt-6">
                <Chatbot />
              </TabsContent>
            </Tabs>
          </div>
          <aside className="space-y-8">
            <OutbreakAlerts />
            <SmsInfo />
          </aside>
        </div>
      </main>
    </div>
  );
}
