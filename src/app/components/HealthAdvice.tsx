'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getHealthAdvice } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles, TriangleAlert } from 'lucide-react';
import type { PersonalizedHealthAdviceOutput } from '@/ai/flows/personalized-health-advice';

const formSchema = z.object({
  age: z.coerce.number().min(1, 'Age must be a positive number.').max(120),
  gender: z.enum(['male', 'female', 'other']),
  activityLevel: z.enum([
    'sedentary',
    'lightly active',
    'moderately active',
    'very active',
    'extra active',
  ]),
  dietaryPreferences: z.string().optional(),
  healthConditions: z.string().optional(),
  goals: z.string().min(5, 'Please describe your goals in at least 5 characters.'),
});

type FormData = z.infer<typeof formSchema>;

export default function HealthAdvice() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<PersonalizedHealthAdviceOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 30,
      gender: 'male',
      activityLevel: 'moderately active',
      dietaryPreferences: '',
      healthConditions: '',
      goals: '',
    },
  });

  function onSubmit(values: FormData) {
    setResult(null);
    setError(null);
    startTransition(async () => {
      const apiResult = await getHealthAdvice(values);
      if (apiResult.success && apiResult.data) {
        setResult(apiResult.data);
      } else {
        setError(apiResult.error || 'An unknown error occurred.');
      }
    });
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Personalized Health Advice</CardTitle>
          <CardDescription>
            Fill in your details below to receive personalized diet, exercise, and hydration advice from
            our AI assistant.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="activityLevel"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Activity Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your activity level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="sedentary">Sedentary</SelectItem>
                        <SelectItem value="lightly active">Lightly Active</SelectItem>
                        <SelectItem value="moderately active">Moderately Active</SelectItem>
                        <SelectItem value="very active">Very Active</SelectItem>
                        <SelectItem value="extra active">Extra Active</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dietaryPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dietary Preferences (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Vegetarian, gluten-free" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="healthConditions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Health Conditions (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Diabetes, high blood pressure" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Health Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Lose weight, gain muscle, improve energy" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="md:col-span-2">
                <Button type="submit" disabled={isPending} className="w-full">
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Advice...
                    </>
                  ) : (
                    'Get My Advice'
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {result && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary h-6 w-6" />
              <CardTitle>Your Personalized Plan</CardTitle>
            </div>
            <CardDescription>Here are some tips to help you reach your goals. Remember to consult a professional before making major changes!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-sm max-w-none rounded-lg border p-4">
              <p className="whitespace-pre-wrap">{result.dietTips}</p>
            </div>
            <div className="prose prose-sm max-w-none rounded-lg border p-4">
               <p className="whitespace-pre-wrap">{result.exerciseRoutine}</p>
            </div>
            <div className="prose prose-sm max-w-none rounded-lg border p-4">
               <p className="whitespace-pre-wrap">{result.hydrationReminder}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {error && (
        <Alert variant="destructive">
          <TriangleAlert className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
