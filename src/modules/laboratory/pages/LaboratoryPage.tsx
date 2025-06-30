import React from 'react';
import { FlaskConical, TestTube, Thermometer, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { ModuleTemplate } from '@/components/ui/ModuleTemplate';

export const LaboratoryPage: React.FC = () => {
  const features = [
    'Sample processing workflows',
    'Equipment monitoring',
    'Quality control protocols',
    'Test result management',
    'Inventory tracking',
    'Safety compliance',
    'Automated reporting',
    'Integration with LIMS'
  ];

  const handleCreateTest = () => {
    console.log('Creating new lab test...');
  };

  const handleManageEquipment = () => {
    console.log('Managing lab equipment...');
  };

  const ActiveTests = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Active Tests</h3>
        <p className="text-sm text-gray-600">Current laboratory analyses</p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'LT-001', type: 'Blood Analysis', sample: 'A001-Blood', status: 'Processing', time: '2h remaining' },
            { id: 'LT-002', type: 'Genetic Screen', sample: 'A002-DNA', status: 'Complete', time: 'Ready' },
            { id: 'LT-003', type: 'Hormone Panel', sample: 'A003-Serum', status: 'Waiting', time: '30m queue' }
          ].map((test) => (
            <div key={test.id} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{test.id}</h4>
                {test.status === 'Complete' ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : test.status === 'Processing' ? (
                  <Clock className="h-5 w-5 text-blue-600" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-orange-600" />
                )}
              </div>
              <p className="text-sm text-gray-900">{test.type}</p>
              <p className="text-sm text-gray-600">{test.sample}</p>
              <p className="text-xs text-gray-500 mt-2">{test.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const EquipmentStatus = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { name: 'PCR Machine #1', status: 'Online', temp: '95°C', icon: Thermometer },
        { name: 'Centrifuge #2', status: 'Online', temp: '4°C', icon: TestTube },
        { name: 'Analyzer #3', status: 'Maintenance', temp: '-', icon: FlaskConical },
        { name: 'Incubator #4', status: 'Online', temp: '37°C', icon: Thermometer }
      ].map((equipment, index) => (
        <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <equipment.icon className="h-6 w-6 text-purple-600" />
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              equipment.status === 'Online' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-orange-100 text-orange-700'
            }`}>
              {equipment.status}
            </span>
          </div>
          <h4 className="font-medium text-gray-900">{equipment.name}</h4>
          <p className="text-sm text-gray-600">{equipment.temp}</p>
        </div>
      ))}
    </div>
  );

  return (
    <ModuleTemplate
      title="Laboratory Management"
      description="Comprehensive laboratory operations and testing management"
      icon={FlaskConical}
      color="purple"
      features={features}
      actions={{
        primary: { label: 'New Test', onClick: handleCreateTest },
        secondary: { label: 'Equipment', onClick: handleManageEquipment }
      }}
    >
      <div className="space-y-6">
        <EquipmentStatus />
        <ActiveTests />
      </div>
    </ModuleTemplate>
  );
}; 