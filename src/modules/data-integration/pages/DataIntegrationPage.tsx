import React from 'react';
import { Database } from 'lucide-react';
import { PlaceholderPage } from '@/components/ui/PlaceholderPage';

export const DataIntegrationPage: React.FC = () => {
  const features = [
    'Multi-source data integration',
    'ETL pipeline management',
    'Data harmonization',
    'Quality assessment',
    'Schema mapping',
    'Real-time synchronization',
    'Data validation rules',
    'API gateway management'
  ];

  return (
    <PlaceholderPage
      title="Data Integration"
      description="Comprehensive data integration and harmonization platform"
      icon={Database}
      color="indigo"
      features={features}
    />
  );
}; 