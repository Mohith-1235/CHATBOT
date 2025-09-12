import { Smartphone } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function SmsInfo() {
  return (
    <Card className="bg-gradient-to-br from-primary/20 to-accent/20">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Smartphone className="h-6 w-6 text-primary" />
          <CardTitle>Use on Any Device</CardTitle>
        </div>
        <CardDescription>
          Access Swasthya Guide via SMS, no internet required.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-foreground/90">
          Send your health questions via SMS to the number below to interact with our AI assistant.
        </p>
        <div className="mt-4 rounded-lg border-2 border-dashed border-primary/50 bg-background/50 p-4 text-center">
          <p className="text-sm text-muted-foreground">Send "SWASTHYA" to</p>
          <p className="text-lg font-bold tracking-widest text-primary">
            555-0101
          </p>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Standard messaging rates may apply.
        </p>
      </CardContent>
    </Card>
  );
}
