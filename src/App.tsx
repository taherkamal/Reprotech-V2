import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';

// Dashboard modules
import { AnalyticsDashboardPage } from '@/modules/analytics-dashboard/pages/AnalyticsDashboardPage';
import { RealtimeMonitoringPage } from '@/modules/realtime-monitoring/pages/RealtimeMonitoringPage';

// Animal Management modules
import { AnimalsPage } from '@/modules/animals/pages/AnimalsPage';
import { PhenotypePage } from '@/modules/phenotype/pages/PhenotypePage';
import { UltrasoundPage } from '@/modules/ultrasound/pages/UltrasoundPage';
import { VaccinationsPage } from '@/modules/vaccinations/pages/VaccinationsPage';

// Reproduction modules
import { BreedingPage } from '@/modules/breeding/pages/BreedingPage';
import { FlushingPage } from '@/modules/flushing/pages/FlushingPage';
import { EmbryoTransferPage } from '@/modules/embryo-transfer/pages/EmbryoTransferPage';
import { AdvancedReproductionPage } from '@/modules/advanced-reproduction/pages/AdvancedReproductionPage';
import { SemenManagementPage } from '@/modules/semen-management/pages/SemenManagementPage';

// Clinical & Lab modules
import { InternalMedicinePage } from '@/modules/internal-medicine/pages/InternalMedicinePage';
import { ClinicalManagementPage } from '@/modules/clinical-management/pages/ClinicalManagementPage';
import { ClinicalHubPage } from '@/modules/clinical-hub/pages/ClinicalHubPage';
import { ClinicalSchedulingPage } from '@/modules/clinical-scheduling/pages/ClinicalSchedulingPage';
import { LaboratoryPage } from '@/modules/laboratory/pages/LaboratoryPage';
import { LabResultsPage } from '@/modules/lab-results/pages/LabResultsPage';

// Genomics & Intelligence modules
import { SNPAnalysisPage } from '@/modules/snp-analysis/pages/SNPAnalysisPage';
import { BeadChipMappingsPage } from '@/modules/beadchip-mappings/pages/BeadChipMappingsPage';
import { GenomicIntelligencePage } from '@/modules/genomic-intelligence/pages/GenomicIntelligencePage';
import { DataIntegrationPage } from '@/modules/data-integration/pages/DataIntegrationPage';

// Customer & CRM modules
import { CustomersPage } from '@/modules/customers/pages/CustomersPage';
import { CalendarPage } from '@/modules/calendar/pages/CalendarPage';

// Biobank & Samples modules
import { BiobankPage } from '@/modules/biobank/pages/BiobankPage';
import { InventoryPage } from '@/modules/inventory/pages/InventoryPage';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          {/* Default route - redirect to analytics dashboard */}
          <Route path="/" element={<Navigate to="/modules/analytics-dashboard" replace />} />
          
          {/* Dashboard Routes */}
          <Route path="/modules/analytics-dashboard" element={<AnalyticsDashboardPage />} />
          <Route path="/modules/realtime-monitoring" element={<RealtimeMonitoringPage />} />
          
          {/* Animal Management Routes */}
          <Route path="/modules/animals" element={<AnimalsPage />} />
          <Route path="/modules/phenotype" element={<PhenotypePage />} />
          <Route path="/modules/ultrasound" element={<UltrasoundPage />} />
          <Route path="/modules/vaccinations" element={<VaccinationsPage />} />
          
          {/* Reproduction Routes */}
          <Route path="/modules/breeding" element={<BreedingPage />} />
          <Route path="/modules/flushing" element={<FlushingPage />} />
          <Route path="/modules/embryo-transfer" element={<EmbryoTransferPage />} />
          <Route path="/modules/advanced-reproduction" element={<AdvancedReproductionPage />} />
          <Route path="/modules/semen-management" element={<SemenManagementPage />} />
          
          {/* Clinical & Lab Routes */}
          <Route path="/modules/internal-medicine" element={<InternalMedicinePage />} />
          <Route path="/modules/clinical-management" element={<ClinicalManagementPage />} />
          <Route path="/modules/clinical-hub" element={<ClinicalHubPage />} />
          <Route path="/modules/clinical-scheduling" element={<ClinicalSchedulingPage />} />
          <Route path="/modules/laboratory" element={<LaboratoryPage />} />
          <Route path="/modules/lab-results" element={<LabResultsPage />} />
          
          {/* Genomics & Intelligence Routes */}
          <Route path="/modules/snp-analysis" element={<SNPAnalysisPage />} />
          <Route path="/modules/beadchip-mappings" element={<BeadChipMappingsPage />} />
          <Route path="/modules/genomic-intelligence" element={<GenomicIntelligencePage />} />
          <Route path="/modules/data-integration" element={<DataIntegrationPage />} />
          
          {/* Customer & CRM Routes */}
          <Route path="/modules/customers" element={<CustomersPage />} />
          <Route path="/modules/calendar" element={<CalendarPage />} />
          
          {/* Biobank & Samples Routes */}
          <Route path="/modules/biobank" element={<BiobankPage />} />
          <Route path="/modules/inventory" element={<InventoryPage />} />
          
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/modules/analytics-dashboard" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
