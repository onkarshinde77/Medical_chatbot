'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Bell, Clock, Pill, Plus, Trash2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  medicine: z.string().min(2, 'Medicine name is required.'),
  dosage: z.string().optional(),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please use HH:MM format.'),
});

type Reminder = z.infer<typeof formSchema> & { id: string };

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medicine: '',
      dosage: '',
      time: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newReminder: Reminder = { ...values, id: Date.now().toString() };
    setReminders((prev) => [...prev, newReminder].sort((a,b) => a.time.localeCompare(b.time)));
    form.reset();
    toast({
      title: 'Reminder Set!',
      description: `You will be reminded to take ${values.medicine}.`,
    });
  }
  
  function deleteReminder(id: string) {
    setReminders(reminders.filter(r => r.id !== id));
     toast({
      title: 'Reminder Removed',
      variant: 'destructive',
    });
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Add Medicine Reminder</CardTitle>
          <CardDescription>
            Schedule reminders for taking your medicines at specific times.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="medicine"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medicine Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Paracetamol" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dosage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dosage (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 500mg or 1 tablet" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time (24-hour format)</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                <Plus className="mr-2 h-4 w-4" /> Add Reminder
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Your Reminders</CardTitle>
        </CardHeader>
        <CardContent>
            {reminders.length === 0 ? (
                 <div className="text-center text-muted-foreground py-8">
                    <Bell className="mx-auto h-12 w-12" />
                    <p className="mt-4">You have no reminders set.</p>
                 </div>
            ) : (
                <ul className="space-y-3">
                    {reminders.map(reminder => (
                        <li key={reminder.id} className="flex items-center justify-between rounded-lg border bg-muted/50 p-4">
                            <div className="flex items-center gap-4">
                                <Pill className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="font-semibold">{reminder.medicine}</p>
                                    <p className="text-sm text-muted-foreground">{reminder.dosage}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary-foreground">
                                    <Clock className="h-4 w-4" />
                                    <span>{reminder.time}</span>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => deleteReminder(reminder.id)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                    <span className="sr-only">Delete</span>
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
