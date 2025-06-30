import React from 'react';
import { Users } from 'lucide-react';
import { PlaceholderPage } from '@/components/ui/PlaceholderPage';

export const CustomersPage: React.FC = () => {
  const features = [
    'Customer relationship management',
    'Contact database',
    'Communication tracking',
    'Service history',
    'Billing integration',
    'Contract management',
    'Lead tracking',
    'Customer analytics'
  ];

  return (
    <PlaceholderPage
      title="Customer Management"
      description="Comprehensive customer relationship management system"
      icon={Users}
      color="orange"
      features={features}
    />
  );
}; 