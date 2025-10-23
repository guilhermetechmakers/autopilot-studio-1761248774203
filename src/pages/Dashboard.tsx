import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Clock, 
  Plus,
  ArrowUpRight,
  Calendar,
  FileText,
  Bot
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const chartData = [
  { name: 'Jan', revenue: 4000, projects: 3 },
  { name: 'Feb', revenue: 3000, projects: 2 },
  { name: 'Mar', revenue: 5000, projects: 4 },
  { name: 'Apr', revenue: 4500, projects: 3 },
  { name: 'May', revenue: 6000, projects: 5 },
  { name: 'Jun', revenue: 5500, projects: 4 },
];

const recentProjects = [
  {
    id: 1,
    name: "E-commerce Platform",
    client: "TechCorp Inc.",
    status: "In Progress",
    progress: 75,
    budget: "$25,000",
    deadline: "2024-02-15"
  },
  {
    id: 2,
    name: "Mobile App Redesign",
    client: "StartupXYZ",
    status: "Review",
    progress: 90,
    budget: "$15,000",
    deadline: "2024-02-10"
  },
  {
    id: 3,
    name: "Data Analytics Dashboard",
    client: "DataFlow Ltd.",
    status: "Planning",
    progress: 25,
    budget: "$35,000",
    deadline: "2024-03-01"
  }
];

const pipelineData = [
  { stage: "Leads", count: 12, value: "$45,000" },
  { stage: "Qualified", count: 8, value: "$32,000" },
  { stage: "Proposals", count: 5, value: "$28,000" },
  { stage: "Negotiation", count: 3, value: "$18,000" },
  { stage: "Closed Won", count: 2, value: "$12,000" }
];

const notifications = [
  {
    id: 1,
    title: "New lead from TechCorp",
    description: "High-value prospect interested in e-commerce platform",
    time: "2 hours ago",
    type: "lead"
  },
  {
    id: 2,
    title: "Proposal approved",
    description: "Mobile App Redesign project ready to start",
    time: "4 hours ago",
    type: "success"
  },
  {
    id: 3,
    title: "AI Copilot suggestion",
    description: "Generated 5 new user stories for current project",
    time: "6 hours ago",
    type: "ai"
  }
];

export function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Welcome back, John!</h1>
          <p className="text-text-secondary mt-2">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex gap-3">
          <Button className="btn-secondary">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Meeting
          </Button>
          <Button className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="card-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-text-primary">$127,500</div>
            <p className="text-xs text-positive flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">Active Projects</CardTitle>
            <FileText className="h-4 w-4 text-text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-text-primary">8</div>
            <p className="text-xs text-positive flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2 this week
            </p>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">Team Members</CardTitle>
            <Users className="h-4 w-4 text-text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-text-primary">12</div>
            <p className="text-xs text-text-secondary">All active</p>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">Avg. Project Time</CardTitle>
            <Clock className="h-4 w-4 text-text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-text-primary">28 days</div>
            <p className="text-xs text-positive flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              -5 days improvement
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue and project count</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(18, 34, 62)', 
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="rgb(73, 152, 243)" 
                  strokeWidth={2}
                  dot={{ fill: 'rgb(73, 152, 243)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pipeline Chart */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Sales Pipeline</CardTitle>
            <CardDescription>Current pipeline by stage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pipelineData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="stage" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(18, 34, 62)', 
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px'
                  }} 
                />
                <Bar 
                  dataKey="count" 
                  fill="rgb(255, 168, 106)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Projects and Notifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <Card className="card-hover lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>Your active projects and their status</CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              View All
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 border border-divider rounded-lg hover:bg-hover-overlay transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-text-primary">{project.name}</h3>
                      <Badge 
                        variant={project.status === 'In Progress' ? 'default' : 
                                project.status === 'Review' ? 'secondary' : 'outline'}
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-text-secondary">{project.client}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary">
                      <span>Budget: {project.budget}</span>
                      <span>Due: {project.deadline}</span>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-divider rounded-full h-2">
                        <div 
                          className="bg-accent h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start gap-3 p-3 border border-divider rounded-lg hover:bg-hover-overlay transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    notification.type === 'lead' ? 'bg-accent' :
                    notification.type === 'success' ? 'bg-positive' :
                    'bg-chart-orange'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-text-primary">{notification.title}</h4>
                    <p className="text-xs text-text-secondary mt-1">{notification.description}</p>
                    <p className="text-xs text-text-secondary mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Copilot Section */}
      <Card className="card-hover">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-accent" />
            <CardTitle>AI Copilot Suggestions</CardTitle>
          </div>
          <CardDescription>AI-powered insights and recommendations for your projects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-divider rounded-lg">
              <h4 className="font-semibold text-text-primary mb-2">Project Optimization</h4>
              <p className="text-sm text-text-secondary mb-3">Consider breaking down the e-commerce platform into smaller sprints for better delivery predictability.</p>
              <Button size="sm" variant="outline">Apply Suggestion</Button>
            </div>
            <div className="p-4 border border-divider rounded-lg">
              <h4 className="font-semibold text-text-primary mb-2">Resource Allocation</h4>
              <p className="text-sm text-text-secondary mb-3">Your mobile app project could benefit from an additional frontend developer.</p>
              <Button size="sm" variant="outline">View Details</Button>
            </div>
            <div className="p-4 border border-divider rounded-lg">
              <h4 className="font-semibold text-text-primary mb-2">Client Communication</h4>
              <p className="text-sm text-text-secondary mb-3">Schedule a check-in with DataFlow Ltd. to discuss the analytics dashboard requirements.</p>
              <Button size="sm" variant="outline">Schedule Meeting</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}