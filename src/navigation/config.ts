import { LucideIcon, Microscope, Beaker, Database, BarChart3, Settings } from 'lucide-react';

export interface NavItem {
  id: string;
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
  disabled?: boolean;
}

export interface NavGroup {
  id: string;
  title: string;
  items: NavItem[];
}

export const navigationConfig: NavGroup[] = [
  {
    id: 'reproduction',
    title: 'Reproduction Management',
    items: [
      {
        id: 'breeding',
        title: 'Breeding Records',
        href: '/breeding',
        icon: Microscope,
        description: 'Manage breeding programs and genetic records'
      },
      {
        id: 'semen',
        title: 'Semen Management',
        href: '/semen',
        icon: Beaker,
        description: 'Semen collection, analysis, and storage'
      }
    ]
  },
  {
    id: 'laboratory',
    title: 'Laboratory & Biobanking',
    items: [
      {
        id: 'biobanking',
        title: 'Biobank Management',
        href: '/biobanking',
        icon: Database,
        description: 'Sample storage and inventory management'
      }
    ]
  },
  {
    id: 'analytics',
    title: 'Analytics & Reports',
    items: [
      {
        id: 'dashboard',
        title: 'Analytics Dashboard',
        href: '/dashboard',
        icon: BarChart3,
        description: 'Performance metrics and insights'
      }
    ]
  },
  {
    id: 'system',
    title: 'System',
    items: [
      {
        id: 'settings',
        title: 'Settings',
        href: '/settings',
        icon: Settings,
        description: 'Application configuration'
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