'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Navigation } from '@/components/layout/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { 
  Search,
  Filter,
  Download,
  Eye,
  Calendar,
  Clock,
  BarChart3,
  FileText,
  Share2,
  Zap,
  GitBranch,
  Shield,
  MapPin,
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { 
  mockDetailedResults,
  mockEnhancedAnalysisJobs,
  mockProteinStructureResults,
  DetailedAnalysisResult,
  formatDate,
  getStatusColor,
  formatFileSize
} from '@/lib/mock-data'

export default function ResultsIndexPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [analysisTypeFilter, setAnalysisTypeFilter] = useState('all')
  const [riskLevelFilter, setRiskLevelFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [filteredResults, setFilteredResults] = useState<DetailedAnalysisResult[]>([])

  // Authentication check
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  // Filter and sort results
  useEffect(() => {
    let filtered = [...mockDetailedResults]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(result => 
        result.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.summary.primaryFindings.some(finding => 
          finding.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }

    // Analysis type filter
    if (analysisTypeFilter !== 'all') {
      filtered = filtered.filter(result => result.analysisType === analysisTypeFilter)
    }

    // Risk level filter
    if (riskLevelFilter !== 'all') {
      filtered = filtered.filter(result => result.summary.riskLevel === riskLevelFilter)
    }

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
        case 'oldest':
          return new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
        case 'confidence':
          return b.summary.confidence - a.summary.confidence
        case 'risk':
          const riskOrder = { critical: 4, high: 3, medium: 2, low: 1 }
          return riskOrder[b.summary.riskLevel] - riskOrder[a.summary.riskLevel]
        default:
          return 0
      }
    })

    setFilteredResults(filtered)
  }, [searchQuery, analysisTypeFilter, riskLevelFilter, sortBy])

  const getAnalysisTypeIcon = (type: string) => {
    switch (type) {
      case 'fasttrack_id': return <Zap className="w-4 h-4" />
      case 'phylogeny': return <GitBranch className="w-4 h-4" />
      case 'variants': return <Search className="w-4 h-4" />
      case 'resistance': return <Shield className="w-4 h-4" />
      case 'outbreak': return <MapPin className="w-4 h-4" />
      default: return <BarChart3 className="w-4 h-4" />
    }
  }

  const getAnalysisTypeName = (type: string) => {
    switch (type) {
      case 'fasttrack_id': return 'FastTrack ID'
      case 'phylogeny': return 'Phylogenetic Analysis'
      case 'variants': return 'Variant Calling'
      case 'resistance': return 'Resistance Analysis'
      case 'outbreak': return 'Outbreak Investigation'
      default: return type
    }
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

  const getCompletedJobs = () => {
    return mockEnhancedAnalysisJobs.filter(job => job.status === 'completed')
  }

  const getTotalResults = () => mockDetailedResults.length
  const getCriticalFindings = () => mockDetailedResults.filter(r => r.summary.riskLevel === 'critical').length
  const getAverageConfidence = () => {
    const total = mockDetailedResults.reduce((sum, r) => sum + r.summary.confidence, 0)
    return Math.round((total / mockDetailedResults.length) * 100)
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
              <p className="text-gray-600 mt-2">View and manage your completed pathogen analyses</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export All
              </Button>
              <Button onClick={() => router.push('/analysis')}>
                <BarChart3 className="w-4 h-4 mr-2" />
                New Analysis
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Results</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getTotalResults()}</div>
              <p className="text-xs text-muted-foreground">
                All completed analyses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Findings</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{getCriticalFindings()}</div>
              <p className="text-xs text-muted-foreground">
                High-risk detections
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{getAverageConfidence()}%</div>
              <p className="text-xs text-muted-foreground">
                Analysis accuracy
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getCompletedJobs().length}</div>
              <p className="text-xs text-muted-foreground">
                Completed analyses
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filter Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                  <Input
                    placeholder="Search results..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Analysis Type</label>
                <Select value={analysisTypeFilter} onValueChange={setAnalysisTypeFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="fasttrack_id">FastTrack ID</SelectItem>
                    <SelectItem value="phylogeny">Phylogenetic</SelectItem>
                    <SelectItem value="variants">Variant Calling</SelectItem>
                    <SelectItem value="resistance">Resistance</SelectItem>
                    <SelectItem value="outbreak">Outbreak</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Risk Level</label>
                <Select value={riskLevelFilter} onValueChange={setRiskLevelFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="confidence">Confidence</SelectItem>
                    <SelectItem value="risk">Risk Level</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Table */}
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results ({filteredResults.length})</CardTitle>
            <CardDescription>
              {filteredResults.length === mockDetailedResults.length 
                ? 'Showing all results' 
                : `Showing ${filteredResults.length} of ${mockDetailedResults.length} results`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Analysis</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Completed</TableHead>
                    <TableHead>Findings</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResults.map((result) => (
                    <TableRow key={result.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            {getAnalysisTypeIcon(result.analysisType)}
                          </div>
                          <div>
                            <div className="font-medium">{result.id}</div>
                            <div className="text-sm text-gray-600">
                              {Math.floor(result.processingTime / 60)}m {result.processingTime % 60}s
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {getAnalysisTypeName(result.analysisType)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getRiskLevelColor(result.summary.riskLevel)} variant="secondary">
                          {result.summary.riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="text-sm font-medium">
                            {Math.round(result.summary.confidence * 100)}%
                          </div>
                          {result.summary.confidence >= 0.9 && <CheckCircle className="w-4 h-4 text-green-500" />}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {formatDate(result.completedAt)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {result.summary.primaryFindings.length > 0 
                            ? result.summary.primaryFindings[0].substring(0, 50) + '...'
                            : 'No findings'}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              // Route to specific results pages based on analysis type
                              if (result.id === 'result_phylo_001') {
                                router.push(`/results/phylogenetic/result_phylo_001`)
                              } else if (result.id === 'result_protein_001') {
                                router.push(`/results/protein/protein_result_001`)
                              } else if (result.id === 'result_mutation_001') {
                                router.push(`/results/mutation/mutation_result_001`)
                              } else {
                                router.push(`/results/${result.id}`)
                              }
                            }}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="w-4 h-4 mr-1" />
                            Share
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            {filteredResults.length === 0 && (
              <div className="text-center py-12">
                <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchQuery || analysisTypeFilter !== 'all' || riskLevelFilter !== 'all'
                    ? 'Try adjusting your filters or search terms.'
                    : 'Start your first analysis to see results here.'}
                </p>
                <div className="mt-6">
                  <Button onClick={() => router.push('/analysis')}>
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Start New Analysis
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 