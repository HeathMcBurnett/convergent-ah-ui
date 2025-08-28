'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Navigation } from '@/components/layout/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { 
  mockDashboardStats,
  mockPathogenTrends,
  mockDatasets,
  mockAnalysisJobs,
  mockAnalysisResults,
  mockRecentActivity,
  formatFileSize,
  formatDate,
  getStatusColor
} from '@/lib/mock-data'
import { 
  Upload,
  Activity,
  Database,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle,
  FileText,
  BarChart3,
  Users,
  Calendar,
  Download,
  CreditCard
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect to login
  }

  // Get user's data
  let userDatasets = mockDatasets.filter(d => d.userId === user?.id)
  
  // Fallback: if no datasets found, show all datasets for demo purposes
  if (userDatasets.length === 0) {
    userDatasets = mockDatasets
  }
  
  let userJobs = mockAnalysisJobs.filter(j => j.userId === user?.id)
  
  // Fallback: if no jobs found, show all jobs for demo purposes
  if (userJobs.length === 0) {
    userJobs = mockAnalysisJobs
  }
  
  const runningJobs = userJobs.filter(j => j.status === 'running')
  const completedJobs = userJobs.filter(j => j.status === 'completed')

  // Chart colors
  const chartColors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6']

  const activityTypeColors = {
    upload: '#3b82f6',
    analysis: '#10b981',
    alert: '#ef4444',
    completed: '#f59e0b'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your pathogen analysis today
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Uploads</CardTitle>
              <Upload className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userDatasets.length}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Analyses</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{runningJobs.length}</div>
              <p className="text-xs text-muted-foreground">
                {runningJobs.length > 0 ? 'In progress' : 'All complete'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedJobs.length}</div>
              <p className="text-xs text-muted-foreground">
                94.2% success rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Data Processed</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatFileSize(userDatasets.reduce((sum, d) => sum + d.sizeBytes, 0))}
              </div>
              <p className="text-xs text-muted-foreground">
                Across all uploads
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pathogen Trends Chart */}
            {/* <Card>
              <CardHeader>
                <CardTitle>Pathogen Detection Trends</CardTitle>
                <CardDescription>
                  Monthly detection vs prediction comparison
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockPathogenTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="detected" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Detected"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Predicted"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card> */}

            {/* Recent Uploads */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Sequence Uploads</CardTitle>
                <CardDescription>
                  Your latest sequence data submissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Filename</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Uploaded</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userDatasets.slice(0, 5).map((dataset) => (
                      <TableRow key={dataset.id}>
                        <TableCell className="font-medium">
                          {dataset.filename}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{dataset.fileType}</Badge>
                        </TableCell>
                        <TableCell>{formatFileSize(dataset.sizeBytes)}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(dataset.status)}>
                            {dataset.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {formatDate(dataset.uploadedAt)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            <Card>
              <CardHeader>
                <CardTitle>Latest Analysis Results</CardTitle>
                <CardDescription>
                  Recent pathogen detection results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Pathogen</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Coverage</TableHead>
                      <TableHead>Matches</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockAnalysisResults.slice(0, 4).map((result) => (
                      <TableRow key={result.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{result.pathogenName}</div>
                            <div className="text-sm text-gray-500">
                              {result.taxonomyId}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Progress value={result.confidence * 100} className="w-16" />
                            <span className="text-sm">
                              {Math.round(result.confidence * 100)}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {Math.round(result.coverage * 100)}%
                        </TableCell>
                        <TableCell>{result.matches.toLocaleString()}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            Report
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Running Jobs */}
            {runningJobs.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Active Jobs
                  </CardTitle>
                  <CardDescription>
                    Currently running analysis jobs
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {runningJobs.map((job) => (
                    <div key={job.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{job.jobType.replace('_', ' ')}</span>
                        <span>{job.progress}%</span>
                      </div>
                      <Progress value={job.progress} />
                      <p className="text-xs text-gray-500">
                        Started {formatDate(job.startedAt || '')}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks and shortcuts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" asChild>
                  <a href="/upload">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload New Sequence
                  </a>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <a href="/analysis">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View All Analyses
                  </a>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <a href="/results">
                    <FileText className="w-4 h-4 mr-2" />
                    Download Reports
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Your latest platform activity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentActivity.slice(0, 5).map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === 'upload' ? 'bg-blue-500' :
                        activity.type === 'analysis' ? 'bg-green-500' :
                        activity.type === 'alert' ? 'bg-red-500' : 'bg-yellow-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(activity.timestamp)}
                        </p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={getStatusColor(activity.status)}
                      >
                        {activity.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Subscription Info */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription Plan</CardTitle>
                <CardDescription>
                  Current plan and usage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Plan</span>
                    <Badge variant={user?.subscription === 'enterprise' ? 'default' : 'secondary'}>
                      {user?.subscription}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Storage Used</span>
                      <span>2.4 GB / 100 GB</span>
                    </div>
                    <Progress value={2.4} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Jobs This Month</span>
                      <span>{userJobs.length} / Unlimited</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="/billing">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Manage Billing
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
} 