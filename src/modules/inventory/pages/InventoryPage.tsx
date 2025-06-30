import React from 'react';
import { Package } from 'lucide-react';
import { PlaceholderPage } from '@/components/ui/PlaceholderPage';

export const InventoryPage: React.FC = () => {
  const features = [
    'Stock level monitoring',
    'Automated reordering',
    'Supplier management',
    'Cost tracking',
    'Expiry date monitoring',
    'Barcode scanning',
    'Audit trails',
    'Reporting dashboards'
  ];

  return (
    <PlaceholderPage
      title="Inventory Management"
      description="Comprehensive inventory and stock management system"
      icon={Package}
      color="teal"
      features={features}
    />
  );
}; 