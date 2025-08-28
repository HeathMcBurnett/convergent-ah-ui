'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Navigation } from '@/components/layout/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  AlertTriangle,
  CheckCircle,
  Info,
  TrendingUp,
  Download,
  Share2,
  FileText,
  MessageCircle,
  Flag,
  Eye,
  Copy,
  Mail,
  Link,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Clock,
  Users,
  Star,
  BookOpen,
  ExternalLink,
  Database,
  FileImage,
  FileSpreadsheet,
  ChevronDown,
  Plus,
  Settings,
  Filter,
  Search,
  MoreHorizontal,
  MapPin,
  Zap,
  Shield,
  GitBranch
} from 'lucide-react'
import { 
  mockDetailedResults,
  DetailedAnalysisResult,
  SmartInsight,
  ResultAnnotation,
  formatDate,
  formatFileSize,
  getStatusColor
} from '@/lib/mock-data'
import { toast } from 'sonner'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'

export default function ResultsPage() {
  const { id } = useParams()
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  
  const [result, setResult] = useState<DetailedAnalysisResult | null>(null)
  const [selectedInsight, setSelectedInsight] = useState<SmartInsight | null>(null)
  const [newAnnotation, setNewAnnotation] = useState('')
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [shareEmail, setShareEmail] = useState('')
  const [annotations, setAnnotations] = useState<ResultAnnotation[]>([])

  // Authentication check
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  // Load result data
  useEffect(() => {
    if (id) {
      const foundResult = mockDetailedResults.find(r => r.id === id)
      if (foundResult) {
        setResult(foundResult)
        setAnnotations(foundResult.annotations)
      }
    }
  }, [id])

  const handleAddAnnotation = () => {
    if (!newAnnotation.trim() || !result || !user) return
    
    const annotation: ResultAnnotation = {
      id: `annotation_${Date.now()}`,
      userId: user.id,
      userName: user.name,
      timestamp: new Date().toISOString(),
      type: 'comment',
      content: newAnnotation,
      resolved: false
    }
    
    setAnnotations(prev => [annotation, ...prev])
    setNewAnnotation('')
    toast.success('Annotation added successfully')
  }

  const handleShareResult = () => {
    if (!shareEmail.trim()) {
      toast.error('Please enter an email address')
      return
    }
    
    // Mock sharing functionality
    toast.success(`Results shared with ${shareEmail}`)
    setShareEmail('')
    setShowShareDialog(false)
  }

  const handleDownloadFile = (file: any) => {
    // Mock download functionality
    toast.success(`Downloading ${file.name}...`)
  }

  const handleExportData = (format: string) => {
    // Mock export functionality
    toast.success(`Exporting results as ${format}...`)
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'critical': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertTriangle className="w-4 h-4" />
      case 'recommendation': return <CheckCircle className="w-4 h-4" />
      case 'trend': return <TrendingUp className="w-4 h-4" />
      case 'anomaly': return <Info className="w-4 h-4" />
      default: return <Info className="w-4 h-4" />
    }
  }

  const getInsightColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-50 border-blue-200'
      case 'medium': return 'bg-yellow-50 border-yellow-200'
      case 'high': return 'bg-orange-50 border-orange-200'
      case 'critical': return 'bg-red-50 border-red-200'
      default: return 'bg-gray-50 border-gray-200'
    }
  }

  const getAnalysisTypeIcon = (type: string) => {
    switch (type) {
      case 'fasttrack_id': return <Zap className="w-5 h-5" />
      case 'phylogeny': return <GitBranch className="w-5 h-5" />
      case 'variants': return <Search className="w-5 h-5" />
      case 'resistance': return <Shield className="w-5 h-5" />
      case 'outbreak': return <MapPin className="w-5 h-5" />
      default: return <Activity className="w-5 h-5" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Result Not Found</h1>
            <p className="text-gray-600 mb-8">The requested analysis result could not be found.</p>
            <Button onClick={() => router.push('/analysis')}>
              Return to Analysis
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                {getAnalysisTypeIcon(result.analysisType)}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Analysis Results
                </h1>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge className={getStatusColor(result.status)} variant="secondary">
                    {result.status}
                  </Badge>
                  <Badge className={getRiskLevelColor(result.summary.riskLevel)} variant="secondary">
                    {result.summary.riskLevel} risk
                  </Badge>
                  <span className="text-sm text-gray-600">
                    Completed {formatDate(result.completedAt)}
                  </span>
                  <span className="text-sm text-gray-600">
                    Processing time: {Math.floor(result.processingTime / 60)}m {result.processingTime % 60}s
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={() => setShowShareDialog(true)}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="visualizations">Visualizations</TabsTrigger>
            <TabsTrigger value="files">Files & Data</TabsTrigger>
            <TabsTrigger value="sharing">Collaboration</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Key Findings */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="w-5 h-5 mr-2 text-yellow-500" />
                      Key Findings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.summary.primaryFindings.map((finding, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Processing Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Processing Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {result.summary.totalSequences.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Total Sequences</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {result.summary.processedSequences.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Processed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {Math.round(result.summary.confidence * 100)}%
                        </div>
                        <div className="text-sm text-gray-600">Confidence</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {result.summary.qualityMetrics.averageLength.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Avg Length</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-600">
                          {result.summary.qualityMetrics.coverageDepth.toFixed(1)}x
                        </div>
                        <div className="text-sm text-gray-600">Coverage</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-indigo-600">
                          {result.summary.qualityMetrics.qualityScore.toFixed(1)}
                        </div>
                        <div className="text-sm text-gray-600">Quality Score</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Analysis-Specific Results */}
                {result.resistanceResults && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Resistance Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-3">Resistance Genes Detected</h4>
                        <div className="space-y-2">
                          {result.resistanceResults.resistanceGenes.map((gene, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div>
                                <span className="font-medium">{gene.gene}</span>
                                <span className="text-sm text-gray-600 ml-2">({gene.drugClass})</span>
                              </div>
                              <Badge variant="outline">
                                {Math.round(gene.confidence * 100)}% confidence
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div>
                        <h4 className="font-medium mb-3">Drug Susceptibility Predictions</h4>
                        <div className="space-y-2">
                          {result.resistanceResults.drugSusceptibility.map((drug, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="font-medium">{drug.drug}</span>
                              <div className="flex items-center space-x-2">
                                <Badge 
                                  className={
                                    drug.prediction === 'resistant' ? 'bg-red-100 text-red-800' :
                                    drug.prediction === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-green-100 text-green-800'
                                  }
                                  variant="secondary"
                                >
                                  {drug.prediction}
                                </Badge>
                                <span className="text-sm text-gray-600">
                                  {Math.round(drug.confidence * 100)}%
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {result.fastTrackResults && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Pathogen Identification</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-lg">{result.fastTrackResults.pathogenIdentification.species}</h4>
                            <p className="text-sm text-gray-600">Taxonomy ID: {result.fastTrackResults.pathogenIdentification.taxonomyId}</p>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800" variant="secondary">
                            {Math.round(result.fastTrackResults.pathogenIdentification.confidence * 100)}% confidence
                          </Badge>
                        </div>
                      </div>
                      
                      {result.fastTrackResults.pathogenIdentification.alternativeMatches.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Alternative Matches</h4>
                          <div className="space-y-2">
                            {result.fastTrackResults.pathogenIdentification.alternativeMatches.map((match, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm">{match.species}</span>
                                <span className="text-sm text-gray-600">{Math.round(match.confidence * 100)}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Smart Insights Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Smart Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result.insights.map((insight) => (
                        <div 
                          key={insight.id}
                          className={`p-3 rounded-lg border cursor-pointer transition-colors hover:bg-gray-50 ${getInsightColor(insight.severity)}`}
                          onClick={() => setSelectedInsight(insight)}
                        >
                          <div className="flex items-start space-x-2">
                            <div className={`mt-1 ${
                              insight.severity === 'critical' ? 'text-red-600' :
                              insight.severity === 'high' ? 'text-orange-600' :
                              insight.severity === 'medium' ? 'text-yellow-600' :
                              'text-blue-600'
                            }`}>
                              {getInsightIcon(insight.type)}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-sm">{insight.title}</h4>
                              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                                {insight.description}
                              </p>
                              <div className="flex items-center justify-between mt-2">
                                <Badge 
                                  className={
                                    insight.severity === 'critical' ? 'bg-red-100 text-red-800' :
                                    insight.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                                    insight.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-blue-100 text-blue-800'
                                  }
                                  variant="secondary"
                                >
                                  {insight.severity}
                                </Badge>
                                <span className="text-xs text-gray-500">
                                  {Math.round(insight.confidence * 100)}% confidence
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('PDF')}>
                      <FileText className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => setShowShareDialog(true)}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Results
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BookOpen className="w-4 h-4 mr-2" />
                      View Guidelines
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Database className="w-4 h-4 mr-2" />
                      Raw Data
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Visualizations Tab */}
          <TabsContent value="visualizations" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Species Distribution Chart */}
              {result.chartData.speciesDistribution && (
                <Card>
                  <CardHeader>
                    <CardTitle>Species Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={result.chartData.speciesDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({name, value}) => `${name}: ${value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {result.chartData.speciesDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}

              {/* Coverage Data Chart */}
              {result.chartData.coverageData && (
                <Card>
                  <CardHeader>
                    <CardTitle>Sequence Coverage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={result.chartData.coverageData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="position" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="coverage" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}

              {/* Quality Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle>Quality Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Average Quality Score</span>
                        <span>{result.summary.qualityMetrics.qualityScore.toFixed(1)}/50</span>
                      </div>
                      <Progress value={(result.summary.qualityMetrics.qualityScore / 50) * 100} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Coverage Depth</span>
                        <span>{result.summary.qualityMetrics.coverageDepth.toFixed(1)}x</span>
                      </div>
                      <Progress value={Math.min((result.summary.qualityMetrics.coverageDepth / 100) * 100, 100)} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Processing Success Rate</span>
                        <span>{Math.round((result.summary.processedSequences / result.summary.totalSequences) * 100)}%</span>
                      </div>
                      <Progress value={(result.summary.processedSequences / result.summary.totalSequences) * 100} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Confidence Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Confidence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <div className="w-32 h-32 mx-auto">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                { name: 'Confidence', value: result.summary.confidence * 100 },
                                { name: 'Uncertainty', value: (1 - result.summary.confidence) * 100 }
                              ]}
                              cx="50%"
                              cy="50%"
                              innerRadius={25}
                              outerRadius={50}
                              startAngle={90}
                              endAngle={450}
                              dataKey="value"
                            >
                              <Cell fill="#3b82f6" />
                              <Cell fill="#e5e7eb" />
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold text-blue-600">
                            {Math.round(result.summary.confidence * 100)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      Overall Analysis Confidence
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Files & Data Tab */}
          <TabsContent value="files" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Generated Files & Data</h2>
              <div className="flex items-center space-x-2">
                <Button variant="outline" onClick={() => handleExportData('ZIP')}>
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.files.map((file) => (
                <Card key={file.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        {file.format === 'pdf' ? <FileText className="w-5 h-5 text-blue-600" /> :
                         file.format === 'csv' ? <FileSpreadsheet className="w-5 h-5 text-green-600" /> :
                         file.format === 'png' || file.format === 'svg' ? <FileImage className="w-5 h-5 text-purple-600" /> :
                         <Database className="w-5 h-5 text-gray-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm truncate">{file.name}</h3>
                        <p className="text-xs text-gray-600 mt-1">{file.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">
                            {formatFileSize(file.size)}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {file.format.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleDownloadFile(file)}
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Collaboration Tab */}
          <TabsContent value="sharing" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Add Annotation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Add your comment or annotation..."
                      value={newAnnotation}
                      onChange={(e) => setNewAnnotation(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <Button onClick={handleAddAnnotation} disabled={!newAnnotation.trim()}>
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Add Annotation
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Collaborators</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result.collaborators.map((collaborator, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-sm font-medium text-blue-600">
                                {collaborator.userName.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <span className="font-medium">{collaborator.userName}</span>
                          </div>
                          <Badge variant="outline">{collaborator.role}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Annotations & Comments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[400px]">
                      <div className="space-y-4">
                        {annotations.map((annotation) => (
                          <div key={annotation.id} className="border-l-4 border-blue-200 pl-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm">{annotation.userName}</span>
                              <span className="text-xs text-gray-500">
                                {formatDate(annotation.timestamp)}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700">{annotation.content}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Badge variant="outline" className="text-xs">
                                {annotation.type}
                              </Badge>
                              {!annotation.resolved && (
                                <Button size="sm" variant="ghost" className="text-xs h-6">
                                  Mark Resolved
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                        {annotations.length === 0 && (
                          <div className="text-center text-gray-500 py-8">
                            No annotations yet. Add the first one above!
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Report Formats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('PDF')}>
                    <FileText className="w-4 h-4 mr-2" />
                    Executive Summary (PDF)
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('HTML')}>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Interactive Report (HTML)
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('DOCX')}>
                    <FileText className="w-4 h-4 mr-2" />
                    Detailed Report (DOCX)
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Formats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('CSV')}>
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    Tabular Data (CSV)
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('JSON')}>
                    <Database className="w-4 h-4 mr-2" />
                    Structured Data (JSON)
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('FASTA')}>
                    <Database className="w-4 h-4 mr-2" />
                    Sequence Data (FASTA)
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Publication Ready</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('LaTeX')}>
                    <BookOpen className="w-4 h-4 mr-2" />
                    LaTeX Figures
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('SVG')}>
                    <FileImage className="w-4 h-4 mr-2" />
                    Vector Graphics (SVG)
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => handleExportData('BibTeX')}>
                    <BookOpen className="w-4 h-4 mr-2" />
                    Citation Format
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Share Dialog */}
        <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share Analysis Results</DialogTitle>
              <DialogDescription>
                Share these results with colleagues or collaborators
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="share-email">Email Address</Label>
                <Input
                  id="share-email"
                  type="email"
                  placeholder="colleague@example.com"
                  value={shareEmail}
                  onChange={(e) => setShareEmail(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="flex-1">
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Link
                </Button>
                <Button variant="outline" className="flex-1">
                  <Link className="w-4 h-4 mr-2" />
                  Generate Public Link
                </Button>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowShareDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleShareResult}>
                <Mail className="w-4 h-4 mr-2" />
                Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Insight Detail Dialog */}
        <Dialog open={!!selectedInsight} onOpenChange={() => setSelectedInsight(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                {selectedInsight && getInsightIcon(selectedInsight.type)}
                <span>{selectedInsight?.title}</span>
                <Badge 
                  className={
                    selectedInsight?.severity === 'critical' ? 'bg-red-100 text-red-800' :
                    selectedInsight?.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                    selectedInsight?.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }
                  variant="secondary"
                >
                  {selectedInsight?.severity}
                </Badge>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-gray-700">{selectedInsight?.description}</p>
              
              <div>
                <h4 className="font-medium mb-2">Evidence</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  {selectedInsight?.evidence.map((evidence, index) => (
                    <li key={index}>{evidence}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Recommended Actions</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  {selectedInsight?.actionableSteps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Confidence: {selectedInsight && Math.round(selectedInsight.confidence * 100)}%</span>
                <span>Sources: {selectedInsight?.sources.join(', ')}</span>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
} 