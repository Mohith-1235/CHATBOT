import { AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const alerts = [
  {
    id: 1,
    region: 'Mumbai, MH',
    disease: 'Dengue Fever',
    date: '3 days ago',
    severity: 'High',
  },
  {
    id: 2,
    region: 'Bengaluru, KA',
    disease: 'Chikungunya',
    date: '1 week ago',
    severity: 'Medium',
  },
  {
    id: 3,
    region: 'Kolkata, WB',
    disease: 'Influenza',
    date: '2 weeks ago',
    severity: 'Low',
  },
];

export function OutbreakAlerts() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-6 w-6 text-destructive" />
          <CardTitle>Regional Outbreak Alerts</CardTitle>
        </div>
        <CardDescription>
          Real-time alerts for disease outbreaks in various regions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {alerts.map((alert) => (
            <li key={alert.id} className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{alert.disease}</p>
                <p className="text-sm text-muted-foreground">{alert.region}</p>
              </div>
              <div className="text-right">
                <Badge
                  variant={
                    alert.severity === 'High'
                      ? 'destructive'
                      : alert.severity === 'Medium'
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {alert.severity}
                </Badge>
                <p className="mt-1 text-xs text-muted-foreground">
                  {alert.date}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
