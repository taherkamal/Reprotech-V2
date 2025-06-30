import React from 'react';
import { Brain, Dna, Search, Cpu, TrendingUp, Target } from 'lucide-react';
import { ModuleTemplate } from '@/components/ui/ModuleTemplate';

export const GenomicIntelligencePage: React.FC = () => {
  const features = [
    'AI-powered genomic analysis',
    'SNP association studies',
    'Population genetics',
    'Breeding value prediction',
    'Disease susceptibility mapping',
    'Kinship analysis',
    'Genome-wide association studies',
    'Machine learning algorithms'
  ];

  const handleRunAnalysis = () => {
    console.log('Running genomic analysis...');
  };

  const handleTrainModel = () => {
    console.log('Training AI model...');
  };

  const AIModels = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <Brain className="h-6 w-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Breeding Predictor</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          AI model predicting breeding success based on genomic markers
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Accuracy</span>
            <span className="font-medium text-green-600">97.3%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Predictions</span>
            <span className="font-medium">2,847</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Status</span>
            <span className="text-green-600">Active</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Dna className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Disease Classifier</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Deep learning model for disease susceptibility analysis
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Accuracy</span>
            <span className="font-medium text-green-600">94.7%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Classifications</span>
            <span className="font-medium">1,523</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Status</span>
            <span className="text-blue-600">Training</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <Target className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Trait Optimizer</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Multi-objective optimization for desired trait combinations
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Accuracy</span>
            <span className="font-medium text-green-600">91.8%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Optimizations</span>
            <span className="font-medium">892</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Status</span>
            <span className="text-green-600">Active</span>
          </div>
        </div>
      </div>
    </div>
  );

  const RecentAnalyses = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Recent Analyses</h3>
        <p className="text-sm text-gray-600">Latest genomic intelligence results</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Analysis ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Animals
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Confidence
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {[
              { id: 'GA-001', type: 'GWAS', animals: 45, status: 'Complete', confidence: '97.3%', date: '2025-06-30' },
              { id: 'GA-002', type: 'Kinship', animals: 28, status: 'Complete', confidence: '94.7%', date: '2025-06-29' },
              { id: 'GA-003', type: 'Breeding Prediction', animals: 12, status: 'Processing', confidence: '-', date: '2025-06-29' }
            ].map((analysis) => (
              <tr key={analysis.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {analysis.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {analysis.type}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {analysis.animals}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    analysis.status === 'Complete' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {analysis.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {analysis.confidence}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {analysis.date}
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
      title="Genomic Intelligence"
      description="AI-powered genomic analysis and predictive modeling"
      icon={Brain}
      color="indigo"
      badge="AI POWERED"
      features={features}
      actions={{
        primary: { label: 'Run Analysis', onClick: handleRunAnalysis },
        secondary: { label: 'Train Model', onClick: handleTrainModel }
      }}
    >
      <div className="space-y-6">
        <AIModels />
        <RecentAnalyses />
      </div>
    </ModuleTemplate>
  );
}; 