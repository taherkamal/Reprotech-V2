import React from 'react';
import { Zap } from 'lucide-react';
import { PlaceholderPage } from '@/components/ui/PlaceholderPage';

export const FlushingPage: React.FC = () => {
  const features = [
    'Embryo flushing procedures',
    'Donor preparation protocols',
    'Recovery rate tracking',
    'Embryo quality assessment',
    'Equipment management',
    'Success rate analysis',
    'Protocol optimization',
    'Staff scheduling'
  ];

  return (
    <PlaceholderPage
      title="Embryo Flushing"
      description="Embryo collection and flushing procedure management"
      icon={Zap}
      color="pink"
      features={features}
    />
  );
}; 