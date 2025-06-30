import React from 'react';
import { Brain, Sparkles, TestTube, Target, TrendingUp } from 'lucide-react';
import { ModuleTemplate } from '@/components/ui/ModuleTemplate';

export const AdvancedReproductionPage: React.FC = () => {
  const features = [
    'AI-powered embryo selection',
    'MOET (Multiple Ovulation Embryo Transfer)',
    'IVF/ICSI procedures',
    'Embryo cryopreservation',
    'Genetic screening protocols',
    'Success rate prediction',
    'Protocol optimization',
    'Real-time monitoring'
  ];

  const handleCreateSession = () => {
    console.log('Creating new reproduction session...');
  };

  const handleAnalyzeData = () => {
    console.log('Analyzing reproduction data...');
  };

  const TechnologyCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-pink-100 rounded-lg">
            <Sparkles className="h-6 w-6 text-pink-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">AI Embryo Selection</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Advanced AI algorithms for optimal embryo selection with 94.2% accuracy
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Success Rate</span>
            <span className="font-medium">94.2%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Analyses</span>
            <span className="font-medium">1,247</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-purple-100 rounded-lg">
            <TestTube className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">MOET Protocol</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Enhanced Multiple Ovulation Embryo Transfer v3.0 with optimized protocols
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Success Rate</span>
            <span className="font-medium">87.5%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Active Sessions</span>
            <span className="font-medium">23</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <Target className="h-6 w-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">IVF/ICSI</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          In vitro fertilization with intracytoplasmic sperm injection
        </p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Success Rate</span>
            <span className="font-medium">78.9%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Procedures</span>
            <span className="font-medium">456</span>
          </div>
        </div>
      </div>
    </div>
  );

  const RecentSessions = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Recent Sessions</h3>
        <p className="text-sm text-gray-600">Latest reproductive technology sessions</p>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {[
            { id: 'RS-001', type: 'MOET', animal: 'Holstein Donor #247', status: 'In Progress', date: '2025-06-30' },
            { id: 'RS-002', type: 'IVF', animal: 'Angus Donor #189', status: 'Completed', date: '2025-06-29' },
            { id: 'RS-003', type: 'AI Analysis', animal: 'Arabian Mare #034', status: 'Analysis', date: '2025-06-29' }
          ].map((session) => (
            <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Brain className="h-5 w-5 text-pink-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{session.id} - {session.type}</p>
                  <p className="text-sm text-gray-600">{session.animal}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                  {session.status}
                </span>
                <p className="text-sm text-gray-500 mt-1">{session.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <ModuleTemplate
      title="Advanced Reproduction"
      description="AI-powered reproductive technologies and protocols"
      icon={Brain}
      color="pink"
      badge="AI POWERED"
      features={features}
      actions={{
        primary: { label: 'New Session', onClick: handleCreateSession },
        secondary: { label: 'Analyze Data', onClick: handleAnalyzeData }
      }}
    >
      <div className="space-y-6">
        <TechnologyCards />
        <RecentSessions />
      </div>
    </ModuleTemplate>
  );
}; 