import React from 'react';
import { Calendar } from 'lucide-react';
import { PlaceholderPage } from '@/components/ui/PlaceholderPage';

export const CalendarPage: React.FC = () => {
  const features = [
    'Unified calendar system',
    'Multi-module integration',
    'Event scheduling',
    'Resource booking',
    'Reminder notifications',
    'Recurring events',
    'Team coordination',
    'Mobile synchronization'
  ];

  return (
    <PlaceholderPage
      title="Calendar System"
      description="Integrated calendar and scheduling management across all modules"
      icon={Calendar}
      color="orange"
      features={features}
    />
  );
}; 