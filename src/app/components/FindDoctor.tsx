'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Phone, Search } from 'lucide-react';

export default function FindDoctor() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Find a Doctor or Hospital</CardTitle>
          <CardDescription>
            Enter your location or pin code to find healthcare providers near you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex gap-2">
            <Input type="text" placeholder="Enter city, address, or pin code..." className="flex-1" />
            <Button type="submit">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Feature coming soon.
          </p>
        </CardContent>
      </Card>

      <Card className="border-destructive bg-destructive/10">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Phone className="h-6 w-6 text-destructive" />
            <CardTitle className="text-destructive">Emergency Contact</CardTitle>
          </div>
          <CardDescription className="text-destructive/80">
            In case of a medical emergency, please use the contact information below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border border-destructive/30 bg-background p-4">
            <div>
              <p className="font-semibold">Ambulance (India)</p>
              <p className="text-sm text-muted-foreground">National Emergency Number</p>
            </div>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:108" className="text-lg font-bold">
                <Phone className="mr-2 h-4 w-4" />
                108
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
