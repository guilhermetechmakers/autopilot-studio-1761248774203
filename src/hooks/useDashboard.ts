import { useQuery } from '@tanstack/react-query';

// Mock data for dashboard KPIs
const mockDashboardData = {
  totalRevenue: 127500,
  activeProjects: 8,
  teamMembers: 12,
  avgProjectTime: 28,
  revenueGrowth: 12.5,
  projectGrowth: 2,
  timeImprovement: -5
};

const mockChartData = [
  { name: 'Jan', revenue: 4000, projects: 3 },
  { name: 'Feb', revenue: 3000, projects: 2 },
  { name: 'Mar', revenue: 5000, projects: 4 },
  { name: 'Apr', revenue: 4500, projects: 3 },
  { name: 'May', revenue: 6000, projects: 5 },
  { name: 'Jun', revenue: 5500, projects: 4 },
];

const mockPipelineData = [
  { stage: 'Leads', count: 12, value: 45000 },
  { stage: 'Qualified', count: 8, value: 32000 },
  { stage: 'Proposals', count: 5, value: 28000 },
  { stage: 'Negotiation', count: 3, value: 18000 },
  { stage: 'Closed Won', count: 2, value: 12000 }
];

const mockNotifications = [
  {
    id: 1,
    title: 'New lead from TechCorp',
    description: 'High-value prospect interested in e-commerce platform',
    time: '2 hours ago',
    type: 'lead'
  },
  {
    id: 2,
    title: 'Proposal approved',
    description: 'Mobile App Redesign project ready to start',
    time: '4 hours ago',
    type: 'success'
  },
  {
    id: 3,
    title: 'AI Copilot suggestion',
    description: 'Generated 5 new user stories for current project',
    time: '6 hours ago',
    type: 'ai'
  }
];

export interface DashboardKPIs {
  totalRevenue: number;
  activeProjects: number;
  teamMembers: number;
  avgProjectTime: number;
  revenueGrowth: number;
  projectGrowth: number;
  timeImprovement: number;
}

export interface ChartDataPoint {
  name: string;
  revenue: number;
  projects: number;
}

export interface PipelineDataPoint {
  stage: string;
  count: number;
  value: number;
}

export interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  type: 'lead' | 'success' | 'ai' | 'warning' | 'error';
}

// Query keys
export const dashboardKeys = {
  all: ['dashboard'] as const,
  kpis: () => [...dashboardKeys.all, 'kpis'] as const,
  chart: () => [...dashboardKeys.all, 'chart'] as const,
  pipeline: () => [...dashboardKeys.all, 'pipeline'] as const,
  notifications: () => [...dashboardKeys.all, 'notifications'] as const,
};

// Get dashboard KPIs
export const useDashboardKPIs = () => {
  return useQuery({
    queryKey: dashboardKeys.kpis(),
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockDashboardData;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get chart data
export const useChartData = () => {
  return useQuery({
    queryKey: dashboardKeys.chart(),
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockChartData;
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

// Get pipeline data
export const usePipelineData = () => {
  return useQuery({
    queryKey: dashboardKeys.pipeline(),
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockPipelineData;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get notifications
export const useNotifications = () => {
  return useQuery({
    queryKey: dashboardKeys.notifications(),
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockNotifications;
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};