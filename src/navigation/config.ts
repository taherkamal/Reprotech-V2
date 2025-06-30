import { 
  LucideIcon, 
  BarChart3, 
  Activity,
  Dog, 
  Dna, 
  Stethoscope, 
  Syringe,
  Heart,
  Microscope,
  TestTube,
  Beaker,
  FlaskConical,
  Zap,
  Database,
  Computer,
  Calendar,
  Users,
  Package,
  Settings,
  Monitor,
  Brain,
  Sparkles,
  HelpCircle,
  Building,
  Clock
} from 'lucide-react';

export interface NavItem {
  id: string;
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
  disabled?: boolean;
  badge?: string;
}

export interface NavGroup {
  id: string;
  title: string;
  icon: LucideIcon;
  items: NavItem[];
  color?: string;
}

export const navigationConfig: NavGroup[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: BarChart3,
    color: 'blue',
    items: [
      {
        id: 'analytics-dashboard',
        title: 'Analytics Dashboard',
        href: '/modules/analytics-dashboard',
        icon: BarChart3,
        description: 'Comprehensive analytics and reporting'
      },
      {
        id: 'realtime-monitoring',
        title: 'Real-time Monitoring',
        href: '/modules/realtime-monitoring',
        icon: Activity,
        description: 'Live system monitoring and alerts'
      }
    ]
  },
  {
    id: 'animal-management',
    title: 'Animal Management',
    icon: Dog,
    color: 'green',
    items: [
      {
        id: 'animals',
        title: 'Animals Database',
        href: '/modules/animals',
        icon: Dog,
        description: 'Animal records and management'
      },
      {
        id: 'phenotype',
        title: 'Phenotype Analysis',
        href: '/modules/phenotype',
        icon: Dna,
        description: 'Phenotypic data and analysis'
      },
      {
        id: 'ultrasound',
        title: 'Ultrasound',
        href: '/modules/ultrasound',
        icon: Monitor,
        description: 'Ultrasound examinations and imaging'
      },
      {
        id: 'vaccinations',
        title: 'Vaccinations',
        href: '/modules/vaccinations',
        icon: Syringe,
        description: 'Vaccination records and schedules'
      }
    ]
  },
  {
    id: 'reproduction',
    title: 'Reproduction',
    icon: Heart,
    color: 'pink',
    items: [
      {
        id: 'breeding',
        title: 'Breeding',
        href: '/modules/breeding',
        icon: Heart,
        description: 'Breeding programs and genetics'
      },
      {
        id: 'flushing',
        title: 'Flushing',
        href: '/modules/flushing',
        icon: Zap,
        description: 'Embryo flushing procedures'
      },
      {
        id: 'embryo-transfer',
        title: 'Embryo Transfer',
        href: '/modules/embryo-transfer',
        icon: Sparkles,
        description: 'Embryo transfer management'
      },
      {
        id: 'advanced-reproduction',
        title: 'Advanced Reproduction',
        href: '/modules/advanced-reproduction',
        icon: Brain,
        description: 'Advanced reproductive technologies'
      },
      {
        id: 'semen-management',
        title: 'Semen Management',
        href: '/modules/semen-management',
        icon: TestTube,
        description: 'Semen collection and analysis'
      }
    ]
  },
  {
    id: 'clinical-lab',
    title: 'Clinical & Lab',
    icon: Stethoscope,
    color: 'purple',
    items: [
      {
        id: 'internal-medicine',
        title: 'Internal Medicine',
        href: '/modules/internal-medicine',
        icon: Stethoscope,
        description: 'Internal medicine and diagnostics'
      },
      {
        id: 'clinical-management',
        title: 'Clinical Management',
        href: '/modules/clinical-management',
        icon: Building,
        description: 'Clinical workflow management'
      },
      {
        id: 'clinical-hub',
        title: 'Clinical Hub',
        href: '/modules/clinical-hub',
        icon: HelpCircle,
        description: 'Centralized clinical operations'
      },
      {
        id: 'clinical-scheduling',
        title: 'Clinical Scheduling',
        href: '/modules/clinical-scheduling',
        icon: Clock,
        description: 'Appointment and procedure scheduling'
      },
      {
        id: 'laboratory',
        title: 'Laboratory',
        href: '/modules/laboratory',
        icon: FlaskConical,
        description: 'Laboratory management and testing'
      },
      {
        id: 'lab-results',
        title: 'Lab Results',
        href: '/modules/lab-results',
        icon: Beaker,
        description: 'Laboratory results and analysis'
      }
    ]
  },
  {
    id: 'genomics-intelligence',
    title: 'Genomics & Intelligence',
    icon: Dna,
    color: 'indigo',
    items: [
      {
        id: 'snp-analysis',
        title: 'SNP Analysis',
        href: '/modules/snp-analysis',
        icon: Dna,
        description: 'Single nucleotide polymorphism analysis'
      },
      {
        id: 'beadchip-mappings',
        title: 'BeadChip Mappings',
        href: '/modules/beadchip-mappings',
        icon: Computer,
        description: 'BeadChip array mappings and data'
      },
      {
        id: 'genomic-intelligence',
        title: 'Genomic Intelligence',
        href: '/modules/genomic-intelligence',
        icon: Brain,
        description: 'AI-powered genomic analysis'
      },
      {
        id: 'data-integration',
        title: 'Data Integration',
        href: '/modules/data-integration',
        icon: Database,
        description: 'Data integration and harmonization'
      }
    ]
  },
  {
    id: 'customer-crm',
    title: 'Customer & CRM',
    icon: Users,
    color: 'orange',
    items: [
      {
        id: 'customers',
        title: 'Customers',
        href: '/modules/customers',
        icon: Users,
        description: 'Customer relationship management'
      },
      {
        id: 'calendar',
        title: 'Calendar',
        href: '/modules/calendar',
        icon: Calendar,
        description: 'Calendar and scheduling system'
      }
    ]
  },
  {
    id: 'biobank-samples',
    title: 'Biobank & Samples',
    icon: Package,
    color: 'teal',
    items: [
      {
        id: 'biobank',
        title: 'Biobank',
        href: '/modules/biobank',
        icon: Package,
        description: 'Biobank sample management'
      },
      {
        id: 'inventory',
        title: 'Inventory',
        href: '/modules/inventory',
        icon: Database,
        description: 'Inventory and stock management'
      }
    ]
  }
];

export const getNavItemByHref = (href: string): NavItem | null => {
  for (const group of navigationConfig) {
    const item = group.items.find(item => item.href === href);
    if (item) return item;
  }
  return null;
};

export const getNavGroupByItemId = (itemId: string): NavGroup | null => {
  for (const group of navigationConfig) {
    const item = group.items.find(item => item.id === itemId);
    if (item) return group;
  }
  return null;
}; 