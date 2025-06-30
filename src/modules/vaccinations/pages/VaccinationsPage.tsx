import React from 'react';
import { Syringe } from 'lucide-react';
import { PlaceholderPage } from '@/components/ui/PlaceholderPage';

export const VaccinationsPage: React.FC = () => {
  const features = [
    'Vaccination schedule management',
    'Immunization tracking',
    'Vaccine inventory',
    'Reminder notifications',
    'Health compliance',
    'Batch management',
    'Adverse reaction monitoring',
    'Regulatory reporting'
  ];

  return (
    <PlaceholderPage
      title="Vaccinations"
      description="Comprehensive vaccination management and tracking system"
      icon={Syringe}
      color="green"
      features={features}
    />
  );
}; 