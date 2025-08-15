import { mockCustomerProfiles } from '../data/mockData';
import {
  CustomerProfile,
  CRMDocument,
  Contract,
  Invoice,
  CustomerAnalytics,
  CustomReport,
  CustomerPortalAccess,
  InteractionRecord,
  CRMApiResponse,
  CRMSearchFilters,
  ExportConfiguration,
  ExportResult,
  DocumentRepository,
  ContractManagement,
  InvoiceManagement,
  ModuleIntegration
} from '../types/crmTypes';

// Helper to simulate API response
const createMockResponse = <T>(data: T): Promise<CRMApiResponse<T>> => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          success: true,
          data,
          message: 'Request successful',
        });
      }, 500); // Simulate network delay
    });
  };

class CRMApiService {
  private baseUrl = '/api/crm';

  // Customer Profile Management
  async getCustomers(filters?: CRMSearchFilters): Promise<CRMApiResponse<CustomerProfile[]>> {
    console.log('Fetching customers with filters:', filters);
    // In a real scenario, you'd filter mockCustomerProfiles based on `filters`
    return createMockResponse(mockCustomerProfiles);
  }

  async getCustomer(customerId: string): Promise<CRMApiResponse<CustomerProfile>> {
    const customer = mockCustomerProfiles.find(c => c.id === customerId);
    if (customer) {
      return createMockResponse(customer);
    }
    return Promise.reject({
        success: false,
        data: null,
        message: 'Customer not found',
      });
  }

  async createCustomer(customerData: Omit<CustomerProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<CRMApiResponse<CustomerProfile>> {
    const newCustomer: CustomerProfile = {
        ...customerData,
        id: `cust_${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as CustomerProfile; // Casting might be needed depending on full type definition
      mockCustomerProfiles.push(newCustomer);
      return createMockResponse(newCustomer);
  }

  async updateCustomer(customerId: string, updates: Partial<CustomerProfile>): Promise<CRMApiResponse<CustomerProfile>> {
    const customerIndex = mockCustomerProfiles.findIndex(c => c.id === customerId);
    if (customerIndex > -1) {
      mockCustomerProfiles[customerIndex] = { ...mockCustomerProfiles[customerIndex], ...updates, updatedAt: new Date().toISOString() };
      return createMockResponse(mockCustomerProfiles[customerIndex]);
    }
    return Promise.reject({
        success: false,
        data: null,
        message: 'Customer not found',
      });
  }

  async deleteCustomer(customerId: string): Promise<CRMApiResponse<void>> {
    const customerIndex = mockCustomerProfiles.findIndex(c => c.id === customerId);
    if (customerIndex > -1) {
        mockCustomerProfiles.splice(customerIndex, 1);
        return createMockResponse(undefined);
    }
    return Promise.reject({
        success: false,
        data: null,
        message: 'Customer not found',
      });
  }

  // NOTE: The rest of the methods are not mocked for now.
  // They will throw errors if called, which is acceptable as we focus on core customer profiles.

  // Interaction Management
  async getCustomerInteractions(_customerId: string): Promise<CRMApiResponse<InteractionRecord[]>> {
    throw new Error('getCustomerInteractions is not implemented in mock service');
  }

  async createInteraction(_customerId: string, _interaction: Omit<InteractionRecord, 'id'>): Promise<CRMApiResponse<InteractionRecord>> {
    throw new Error('createInteraction is not implemented in mock service');
  }

  async updateInteraction(_customerId: string, _interactionId: string, _updates: Partial<InteractionRecord>): Promise<CRMApiResponse<InteractionRecord>> {
    throw new Error('updateInteraction is not implemented in mock service');
  }

  // Document Management
  async getCustomerDocuments(_customerId: string): Promise<CRMApiResponse<DocumentRepository>> {
    throw new Error('getCustomerDocuments is not implemented in mock service');
  }

  async uploadDocument(_customerId: string, _file: File, _metadata: Omit<CRMDocument, 'id' | 'createdAt' | 'modifiedAt' | 'size' | 'filePath' | 'version'>): Promise<CRMApiResponse<CRMDocument>> {
    throw new Error('uploadDocument is not implemented in mock service');
  }

  async downloadDocument(_customerId: string, _documentId: string): Promise<Blob> {
    throw new Error('downloadDocument is not implemented in mock service');
  }

  async deleteDocument(_customerId: string, _documentId: string): Promise<CRMApiResponse<void>> {
    throw new Error('deleteDocument is not implemented in mock service');
  }

  async updateDocumentMetadata(_customerId: string, _documentId: string, _metadata: Partial<CRMDocument>): Promise<CRMApiResponse<CRMDocument>> {
    throw new Error('updateDocumentMetadata is not implemented in mock service');
  }

  // Contract Management
  async getCustomerContracts(_customerId: string): Promise<CRMApiResponse<ContractManagement>> {
    throw new Error('getCustomerContracts is not implemented in mock service');
  }

  async createContract(_customerId: string, _contract: Omit<Contract, 'id' | 'createdAt' | 'createdBy' | 'lastModified'>): Promise<CRMApiResponse<Contract>> {
    throw new Error('createContract is not implemented in mock service');
  }

  async updateContract(_customerId: string, _contractId: string, _updates: Partial<Contract>): Promise<CRMApiResponse<Contract>> {
    throw new Error('updateContract is not implemented in mock service');
  }

  async renewContract(_customerId: string, _contractId: string, _renewalData: any): Promise<CRMApiResponse<Contract>> {
    throw new Error('renewContract is not implemented in mock service');
  }

  // Invoice & Financial Management
  async getCustomerInvoices(_customerId: string): Promise<CRMApiResponse<InvoiceManagement>> {
    throw new Error('getCustomerInvoices is not implemented in mock service');
  }

  async createInvoice(_customerId: string, _invoice: Omit<Invoice, 'id' | 'createdAt' | 'createdBy' | 'lastModified'>): Promise<CRMApiResponse<Invoice>> {
    throw new Error('createInvoice is not implemented in mock service');
  }

  async updateInvoiceStatus(_customerId: string, _invoiceId: string, _status: Invoice['status']): Promise<CRMApiResponse<Invoice>> {
    throw new Error('updateInvoiceStatus is not implemented in mock service');
  }

  async recordPayment(_customerId: string, _invoiceId: string, _paymentData: any): Promise<CRMApiResponse<Invoice>> {
    throw new Error('recordPayment is not implemented in mock service');
  }

  // Analytics & Reporting
  async getCustomerAnalytics(_customerId: string, _period?: { startDate: string; endDate: string }): Promise<CRMApiResponse<CustomerAnalytics>> {
    throw new Error('getCustomerAnalytics is not implemented in mock service');
  }

  async generateCustomReport(_reportConfig: CustomReport): Promise<CRMApiResponse<ExportResult>> {
    throw new Error('generateCustomReport is not implemented in mock service');
  }

  async getReportTemplates(): Promise<CRMApiResponse<CustomReport[]>> {
    throw new Error('getReportTemplates is not implemented in mock service');
  }

  async saveReportTemplate(_template: Omit<CustomReport, 'id' | 'createdAt' | 'lastModified' | 'generationCount'>): Promise<CRMApiResponse<CustomReport>> {
    throw new Error('saveReportTemplate is not implemented in mock service');
  }

  // Customer Portal Management
  async getCustomerPortalAccess(_customerId: string): Promise<CRMApiResponse<CustomerPortalAccess>> {
    throw new Error('getCustomerPortalAccess is not implemented in mock service');
  }

  async updatePortalAccess(_customerId: string, _access: Partial<CustomerPortalAccess>): Promise<CRMApiResponse<CustomerPortalAccess>> {
    throw new Error('updatePortalAccess is not implemented in mock service');
  }

  async generatePortalInvitation(_customerId: string): Promise<CRMApiResponse<{ invitationUrl: string; expiryDate: string }>> {
    throw new Error('generatePortalInvitation is not implemented in mock service');
  }

  // Module Integration
  async getModuleIntegration(_customerId: string): Promise<CRMApiResponse<ModuleIntegration>> {
    throw new Error('getModuleIntegration is not implemented in mock service');
  }

  // Search & Export
  async searchCustomers(filters: CRMSearchFilters): Promise<CRMApiResponse<CustomerProfile[]>> {
    console.log('Searching customers with filters:', filters);
    // Simple mock search: filter by searchTerm on name/email
    const term = filters.searchTerm?.toLowerCase();
    const results = term 
      ? mockCustomerProfiles.filter(c => 
          c.legalBusinessName.toLowerCase().includes(term) || 
          c.primaryContactPerson.toLowerCase().includes(term) ||
          c.contactMethods.some(cm => cm.type === 'EMAIL' && cm.value.toLowerCase().includes(term))
        )
      : mockCustomerProfiles;
    return createMockResponse(results);
  }

  async exportCustomers(_config: ExportConfiguration): Promise<CRMApiResponse<ExportResult>> {
    console.log('Exporting customers with config:', _config);
    const exportId = `export_${Date.now()}`;
    const result: ExportResult = {
      exportId,
      fileName: `customer_export_${exportId}.csv`,
      downloadUrl: `/api/crm/exports/${exportId}`,
      expiryDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      recordCount: mockCustomerProfiles.length,
      status: 'COMPLETED',
    };
    return createMockResponse(result);
  }
}

const crmApiService = new CRMApiService();
export default crmApiService;