import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Edit, 
  // The following are not used, but kept for potential future use
  // Phone, 
  // Mail, 
  // MapPin,
  DollarSign,
  Calendar,
  Trash2,
  Eye,
  Building,
  Star,
  TrendingUp,
  FileText,
  PieChart,
  Receipt,
  FileCheck,
  Globe,
  Settings,
  Database
} from 'lucide-react';
import crmApiService from '../services/crmApiService';
import { CustomerProfile } from '../types/crmTypes';

type CRMTab = 
  | 'customers' 
  | 'documents' 
  | 'portal' 
  | 'analytics' 
  | 'invoices' 
  | 'contracts' 
  | 'integration';

interface CustomerStats {
  totalCustomers: number;
  activeCustomers: number;
  premiumCustomers: number;
  totalRevenue: number;
  averageAnimalsPerCustomer: number;
  newCustomersThisMonth: number;
}

export const CustomersPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CRMTab>('customers');
  const [customers, setCustomers] = useState<CustomerProfile[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<CustomerProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [stats, setStats] = useState<CustomerStats | null>(null);
  const [selectedCustomers, setSelectedCustomers] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const calculateStats = useCallback(() => {
    if (customers.length === 0) return;
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => c.status === 'ACTIVE').length;
    const premiumCustomers = customers.filter(c => c.tags.includes('Premium') || c.tags.includes('VIP')).length;
    const totalRevenue = customers.reduce((sum, c) => sum + c.customerLifetimeValue, 0);
    const averageAnimalsPerCustomer = customers.length > 0 ? 
      Math.round(customers.reduce((sum, c) => sum + c.currentAnimalInventory, 0) / customers.length) : 0;
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const newCustomersThisMonth = customers.filter(c => {
      const joinDate = new Date(c.createdAt);
      return joinDate.getMonth() === currentMonth && joinDate.getFullYear() === currentYear;
    }).length;

    setStats({
      totalCustomers,
      activeCustomers,
      premiumCustomers,
      totalRevenue,
      averageAnimalsPerCustomer,
      newCustomersThisMonth
    });
  }, [customers]);

  const filterCustomers = useCallback(() => {
    let filtered = customers;

    if (searchTerm) {
      const lowercasedFilter = searchTerm.toLowerCase();
      filtered = filtered.filter(customer => 
        customer.legalBusinessName.toLowerCase().includes(lowercasedFilter) ||
        customer.customerId.toLowerCase().includes(lowercasedFilter) ||
        customer.primaryContactPerson.toLowerCase().includes(lowercasedFilter) ||
        customer.addresses.some(a => a.city.toLowerCase().includes(lowercasedFilter) || a.state.toLowerCase().includes(lowercasedFilter))
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(customer => customer.category === categoryFilter);
    }

    if (statusFilter) {
      filtered = filtered.filter(customer => customer.status === statusFilter);
    }

    if (regionFilter) {
      const lowercasedRegion = regionFilter.toLowerCase();
      filtered = filtered.filter(customer => customer.addresses.some(a => a.state.toLowerCase().includes(lowercasedRegion) || a.country.toLowerCase().includes(lowercasedRegion)));
    }

    setFilteredCustomers(filtered);
    setCurrentPage(1);
  }, [customers, searchTerm, categoryFilter, statusFilter, regionFilter]);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await crmApiService.getCustomers();
      if (response.success) {
        setCustomers(response.data);
      } else {
        console.error('Error fetching customers:', response.message);
        setCustomers([]);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'customers') {
      fetchCustomers();
    }
  }, [activeTab, fetchCustomers]);

  useEffect(() => {
    filterCustomers();
  }, [filterCustomers]);

  useEffect(() => {
    if (customers.length > 0) {
      calculateStats();
    }
  }, [customers, calculateStats]);


  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'CORPORATE': return 'bg-blue-100 text-blue-800';
      case 'RESEARCH_INSTITUTION': return 'bg-green-100 text-green-800';
      case 'GOVERNMENTAL': return 'bg-yellow-100 text-yellow-800';
      case 'INDIVIDUAL':
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'INACTIVE': return 'bg-yellow-100 text-yellow-800';
      case 'SUSPENDED': return 'bg-red-100 text-red-800';
      case 'FORMER': return 'bg-gray-500 text-white';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSelectCustomer = (customerId: string) => {
    const newSelected = new Set(selectedCustomers);
    if (newSelected.has(customerId)) {
      newSelected.delete(customerId);
    } else {
      newSelected.add(customerId);
    }
    setSelectedCustomers(newSelected);
  };

  const paginatedCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredCustomers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredCustomers, currentPage, itemsPerPage]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allCustomerIds = new Set(paginatedCustomers.map(c => c.id));
      setSelectedCustomers(allCustomerIds);
    } else {
      setSelectedCustomers(new Set());
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'customers':
        return (
          <div>
            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                <StatCard icon={Users} title="Total Customers" value={stats.totalCustomers} />
                <StatCard icon={Star} title="Active Customers" value={stats.activeCustomers} />
                <StatCard icon={TrendingUp} title="Premium Tier" value={stats.premiumCustomers} />
                <StatCard icon={DollarSign} title="Total Revenue" value={`$${(stats.totalRevenue / 1000).toFixed(1)}k`} />
                <StatCard icon={Database} title="Avg. Animals" value={stats.averageAnimalsPerCustomer} />
                <StatCard icon={Calendar} title="New This Month" value={stats.newCustomersThisMonth} />
              </div>
            )}

            {/* Search and Filter Bar */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="relative w-full md:w-1/3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, ID, contact..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                  >
                    <Filter className="w-5 h-5" />
                    <span>{showFilters ? 'Hide' : 'Show'} Filters</span>
                  </button>
                </div>
              </div>
              {showFilters && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select 
                    className="w-full p-2 border rounded-lg"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    aria-label="Filter by category"
                  >
                    <option value="">All Categories</option>
                    <option value="INDIVIDUAL">Individual</option>
                    <option value="CORPORATE">Corporate</option>
                    <option value="GOVERNMENTAL">Governmental</option>
                    <option value="RESEARCH_INSTITUTION">Research Institution</option>
                  </select>
                  <select 
                    className="w-full p-2 border rounded-lg"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter by status"
                  >
                    <option value="">All Statuses</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="SUSPENDED">Suspended</option>
                    <option value="FORMER">Former</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Filter by region..."
                    className="w-full p-2 border rounded-lg"
                    value={regionFilter}
                    onChange={(e) => setRegionFilter(e.target.value)}
                    aria-label="Filter by region"
                  />
                </div>
              )}
            </div>

            {/* Customer Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              {loading ? (
                <div className="p-8 text-center">Loading customers...</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12">
                          <input 
                            type="checkbox" 
                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            onChange={handleSelectAll}
                            checked={selectedCustomers.size === paginatedCustomers.length && paginatedCustomers.length > 0}
                            aria-label="Select all customers on this page"
                          />
                        </th>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-3/12">Customer</th>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-2/12">Category</th>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-2/12">Contact</th>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12">Animals</th>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12">LTV</th>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12">Status</th>
                        <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {paginatedCustomers.map(customer => (
                        <tr key={customer.id} className="hover:bg-gray-50">
                          <td className="p-4">
                            <input 
                              type="checkbox" 
                              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              checked={selectedCustomers.has(customer.id)}
                              onChange={() => handleSelectCustomer(customer.id)}
                              aria-label={`Select customer ${customer.legalBusinessName}`}
                            />
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                                <Building className="h-6 w-6 text-gray-500" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{customer.legalBusinessName}</div>
                                <div className="text-sm text-gray-500">{customer.customerId}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCategoryColor(customer.category)}`}>
                              {customer.category.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-4 whitespace-nowrap text-sm text-gray-500">
                            <div>{customer.primaryContactPerson}</div>
                            <div>{customer.contactMethods.find(c => c.isPrimary && c.type === 'EMAIL')?.value}</div>
                          </td>
                          <td className="p-4 whitespace-nowrap text-sm text-gray-900 text-center">{customer.currentAnimalInventory}</td>
                          <td className="p-4 whitespace-nowrap text-sm text-gray-500">${(customer.customerLifetimeValue / 1000).toFixed(1)}k</td>
                          <td className="p-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(customer.status)}`}>
                              {customer.status}
                            </span>
                          </td>
                          <td className="p-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button title="View Details" className="text-blue-600 hover:text-blue-900"><Eye className="w-5 h-5" /></button>
                              <button title="Edit Customer" className="text-yellow-600 hover:text-yellow-900"><Edit className="w-5 h-5" /></button>
                              <button title="Delete Customer" className="text-red-600 hover:text-red-900"><Trash2 className="w-5 h-5" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {/* Pagination Controls */}
              <div className="p-4 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredCustomers.length)} of {filteredCustomers.length} results
                </div>
                <div className="flex space-x-2">
                  <button 
                    className="px-3 py-1 border rounded-md text-sm bg-white hover:bg-gray-50 disabled:opacity-50"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                  <button 
                    className="px-3 py-1 border rounded-md text-sm bg-white hover:bg-gray-50 disabled:opacity-50"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage * itemsPerPage >= filteredCustomers.length}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="p-8 bg-white rounded-lg shadow">Content for {activeTab} goes here.</div>;
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-full mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Customers & CRM</h1>
          <div className="flex items-center space-x-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-200 flex items-center">
              <Plus className="w-5 h-5 mr-2" />
              Add Customer
            </button>
            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition duration-200 flex items-center">
              <Download className="w-5 h-5 mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <TabButton name="customers" label="Customers" icon={Users} activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="documents" label="Documents" icon={FileText} activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="contracts" label="Contracts" icon={FileCheck} activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="invoices" label="Invoices" icon={Receipt} activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="analytics" label="Analytics" icon={PieChart} activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="portal" label="Portal Access" icon={Globe} activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="integration" label="Integration" icon={Settings} activeTab={activeTab} setActiveTab={setActiveTab} />
            </nav>
          </div>
        </div>

        {renderContent()}
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ElementType, title: string, value: string | number }> = ({ icon: Icon, title, value }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm flex items-center">
    <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const TabButton: React.FC<{
  name: CRMTab;
  label: string;
  icon: React.ElementType;
  activeTab: CRMTab;
  setActiveTab: (tab: CRMTab) => void;
}> = ({ name, label, icon: Icon, activeTab, setActiveTab }) => (
  <button
    onClick={() => setActiveTab(name)}
    className={`${
      activeTab === name
        ? 'border-blue-500 text-blue-600'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    } group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm`}
  >
    <Icon className="-ml-0.5 mr-2 h-5 w-5" />
    <span>{label}</span>
  </button>
);