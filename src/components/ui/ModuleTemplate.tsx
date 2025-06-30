import React from 'react';
import { LucideIcon, Plus, Search, Filter, Download, Upload } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ModuleTemplateProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color?: string;
  children?: React.ReactNode;
  actions?: {
    primary?: { label: string; onClick: () => void };
    secondary?: { label: string; onClick: () => void };
  };
  features?: string[];
  badge?: string;
}

export const ModuleTemplate: React.FC<ModuleTemplateProps> = ({
  title,
  description,
  icon: Icon,
  color = 'blue',
  children,
  actions,
  features = [],
  badge
}) => {
  const getColorClasses = (colorName: string) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      pink: 'bg-pink-100 text-pink-600',
      purple: 'bg-purple-100 text-purple-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      orange: 'bg-orange-100 text-orange-600',
      teal: 'bg-teal-100 text-teal-600',
    };
    return colorMap[colorName as keyof typeof colorMap] || colorMap.blue;
  };

  const getBorderColor = (colorName: string) => {
    const colorMap = {
      blue: 'border-blue-200',
      green: 'border-green-200',
      pink: 'border-pink-200',
      purple: 'border-purple-200',
      indigo: 'border-indigo-200',
      orange: 'border-orange-200',
      teal: 'border-teal-200',
    };
    return colorMap[colorName as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`border-b pb-4 ${getBorderColor(color)}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-xl ${getColorClasses(color)}`}>
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
                {badge && (
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                    {badge}
                  </span>
                )}
              </div>
              <p className="text-gray-600 mt-1">{description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {actions?.secondary && (
              <Button 
                variant="outline" 
                onClick={actions.secondary.onClick}
                className="flex items-center space-x-2"
              >
                <Upload className="h-4 w-4" />
                <span>{actions.secondary.label}</span>
              </Button>
            )}
            {actions?.primary && (
              <Button 
                onClick={actions.primary.onClick}
                className="flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>{actions.primary.label}</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder={`Search ${title.toLowerCase()}...`}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Content */}
      {children ? (
        children
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <Icon className="mx-auto h-16 w-16 text-gray-400" />
            <h3 className="mt-4 text-xl font-medium text-gray-900">No data available</h3>
            <p className="mt-2 text-gray-500">
              This is a clean frontend environment. Backend integration needed for data.
            </p>
            <div className="mt-8">
              {actions?.primary && (
                <Button onClick={actions.primary.onClick} size="lg">
                  {actions.primary.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Module Info */}
      {features.length > 0 && (
        <div className={`bg-gray-50 border rounded-lg p-6 ${getBorderColor(color)}`}>
          <h4 className="font-semibold text-gray-900 mb-3">
            Module Features (Ready for Backend Integration)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                <div className={`w-1.5 h-1.5 rounded-full ${getColorClasses(color).split(' ')[0]}`} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}; 