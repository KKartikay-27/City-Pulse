export type Alert = {
  id: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'critical';
  city?: string;
  time: string;
};

export const alerts: Alert[] = [
  { id: '1', title: 'Water Supply Disruption', description: 'Maintenance in Sector 22 from 10am-4pm.', severity: 'warning', city: 'New Delhi', time: new Date().toISOString() },
  { id: '2', title: 'Air Quality Alert', description: 'AQI rising in central areas. Limit outdoor activity.', severity: 'critical', city: 'New Delhi', time: new Date().toISOString() },
  { id: '3', title: 'Metro Service Update', description: 'Yellow line 10 min delays due to crowding.', severity: 'info', city: 'New Delhi', time: new Date().toISOString() },
];
