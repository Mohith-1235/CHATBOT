'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Bot, Loader2 } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import type { VaccinationScheduleOutput } from '@/ai/flows/vaccination-schedule-information';
import { handleVaccinationSchedule } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  ageGroup: z.enum(['child', 'adult']),
  region: z.string().min(2, {
    message: 'Please enter a valid region.',
  }),
});

export function VaccinationSchedule() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<VaccinationScheduleOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ageGroup: 'child',
      region: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setResult(null);
    startTransition(async () => {
      const { data, error } = await handleVaccinationSchedule(values);
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error,
        });
        return;
      }
      setResult(data);
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Vaccination Schedules</CardTitle>
        <CardDescription>
          Find vaccination schedules for children and adults based on your region.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row">
              <FormField
                control={form.control}
                name="ageGroup"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Age Group</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isPending}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an age group" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="child">Child</SelectItem>
                        <SelectItem value="adult">Adult</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="region"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Region/City</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Delhi" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Schedule
            </Button>
          </form>
        </Form>

        {isPending && (
          <div className="mt-6 flex items-center justify-center rounded-lg border bg-secondary/50 p-6">
            <Loader2 className="mr-4 h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Fetching schedule...</p>
          </div>
        )}

        {result && (
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-4 rounded-lg border p-4">
              <Avatar className="h-9 w-9 border">
                <AvatarFallback>
                  <Bot className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2 pt-1.5">
                <h3 className="font-semibold">Recommended Schedule</h3>
                <p className="text-sm text-foreground/90 whitespace-pre-wrap">
                  {result.schedule}
                </p>
              </div>
            </div>
            {result.localAvailabilityDisclaimer && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Disclaimer</AlertTitle>
                <AlertDescription>
                  {result.localAvailabilityDisclaimer}
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
