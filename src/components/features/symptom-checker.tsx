'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Bot, Loader2, User } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import type { SymptomCheckerOutput } from '@/ai/flows/symptom-checker';
import { handleSymptomCheck } from '@/app/actions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  symptoms: z.string().min(10, {
    message: 'Please describe your symptoms in at least 10 characters.',
  }),
});

export function SymptomChecker() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<SymptomCheckerOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setResult(null);
    startTransition(async () => {
      const { data, error } = await handleSymptomCheck(values);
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
        <CardTitle>Symptom Checker</CardTitle>
        <CardDescription>
          Describe your symptoms to get initial guidance. This is not a substitute for professional medical advice.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="symptoms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Symptoms</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I have a fever, cough, and a headache..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Check Symptoms
            </Button>
          </form>
        </Form>

        {isPending && (
          <div className="mt-6 flex items-center justify-center rounded-lg border bg-secondary/50 p-6">
            <Loader2 className="mr-4 h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Analyzing your symptoms...</p>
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
                <h3 className="font-semibold">Guidance</h3>
                <p className="text-sm text-foreground/90 whitespace-pre-wrap">
                  {result.recommendation}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
