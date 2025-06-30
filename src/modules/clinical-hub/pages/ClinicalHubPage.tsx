import React from 'react';
import { HelpCircle } from 'lucide-react';
import { PlaceholderPage } from '@/components/ui/PlaceholderPage';

export const ClinicalHubPage: React.FC = () => {
  const features = [
    'Centralized clinical operations',
    'Multi-module integration',
    'Workflow orchestration',
    'Decision support tools',
    'Clinical protocols',
    'Task coordination',
    'Status monitoring',
    'Alert management'
  ];

  return (
    <PlaceholderPage
      title="Clinical Hub"
      description="Centralized hub for all clinical operations and workflows"
      icon={HelpCircle}
      color="purple"
      features={features}
    />
  );
}; 