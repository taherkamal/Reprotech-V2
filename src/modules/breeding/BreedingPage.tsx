import React from 'react';
import { Microscope, Plus, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const BreedingPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Microscope className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Breeding Records</h1>
              <p className="text-gray-600">Manage breeding programs and genetic records</p>
            </div>
          </div>
          <Button className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>New Breeding Record</span>
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search breeding records..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <Button variant="outline" className="flex items-center space-x-2">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
        </Button>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="text-center py-12">
          <Microscope className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">No breeding records yet</h3>
          <p className="mt-2 text-gray-500">
            This is a clean frontend environment. Backend integration needed for data.
          </p>
          <div className="mt-6">
            <Button>Create First Record</Button>
          </div>
        </div>
      </div>

      {/* Module Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Module Features (Ready for Backend)</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Breeding program management</li>
          <li>• Genetic record tracking</li>
          <li>• Performance analytics</li>
          <li>• Integration with semen management</li>
        </ul>
      </div>
    </div>
  );
}; 