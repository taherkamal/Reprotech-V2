import React from 'react';
import { Dog, Plus, Search, Filter, FileText } from 'lucide-react';
import { ModuleTemplate } from '@/components/ui/ModuleTemplate';
import { Button } from '@/components/ui/Button';

export const AnimalsPage: React.FC = () => {
  const features = [
    'Complete animal registry',
    'Genetic lineage tracking',
    'Health records management',
    'Performance monitoring',
    'Breeding history',
    'Vaccination schedules',
    'Photo documentation',
    'QR code identification'
  ];

  const handleAddAnimal = () => {
    console.log('Adding new animal...');
  };

  const handleBulkImport = () => {
    console.log('Bulk importing animals...');
  };

  // Sample animal data
  const sampleAnimals = [
    { id: 'A001', name: 'Bella', species: 'Bovine', breed: 'Holstein', status: 'Active', age: '3 years' },
    { id: 'A002', name: 'Max', species: 'Bovine', breed: 'Angus', status: 'Active', age: '4 years' },
    { id: 'A003', name: 'Luna', species: 'Equine', breed: 'Arabian', status: 'Active', age: '5 years' },
    { id: 'A004', name: 'Thor', species: 'Camel', breed: 'Dromedary', status: 'Active', age: '6 years' },
    { id: 'A005', name: 'Star', species: 'Ovine', breed: 'Merino', status: 'Active', age: '2 years' }
  ];

  const AnimalTable = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Animal Registry</h3>
        <p className="text-sm text-gray-600">Manage your animal database</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Species
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Breed
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Age
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sampleAnimals.map((animal) => (
              <tr key={animal.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {animal.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {animal.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {animal.species}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {animal.breed}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {animal.age}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    {animal.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <Button variant="ghost" size="sm">
                    <FileText className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <ModuleTemplate
      title="Animals Database"
      description="Comprehensive animal records and management system"
      icon={Dog}
      color="green"
      features={features}
      actions={{
        primary: { label: 'Add Animal', onClick: handleAddAnimal },
        secondary: { label: 'Bulk Import', onClick: handleBulkImport }
      }}
    >
      <AnimalTable />
    </ModuleTemplate>
  );
}; 