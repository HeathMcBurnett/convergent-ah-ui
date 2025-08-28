'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Navigation } from '@/components/layout/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { 
  mockPhylogeneticResults,
  PhylogeneticAnalysisResult,
  formatDate,
  formatFileSize
} from '@/lib/mock-data'
import { InteractiveTree } from '@/components/phylogenetic/interactive-tree'
import { GeographicMap } from '@/components/phylogenetic/geographic-map'
import { ThreatScoreCard } from '@/components/ui/threat-score-card'
import { 
  GitBranch,
  MapPin,
  AlertTriangle,
  TrendingUp,
  Download,
  Share,
  Eye,
  Globe,
  Dna,
  Activity,
  Shield,
  Calendar,
  Users,
  BarChart3,
  Copy,
  Mail,
  Link
} from 'lucide-react'
import { toast } from 'sonner'

export default function PhylogeneticResultsPage() {
  const { id } = useParams()
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [result, setResult] = useState<PhylogeneticAnalysisResult | null>(null)
  
  // Share modal state
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [shareEmail, setShareEmail] = useState('')
  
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

  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  useEffect(() => {
    // Load phylogenetic result data
    const resultData = mockPhylogeneticResults.find(r => r.id === id)
    if (resultData) {
      setResult(resultData)
    }
  }, [id])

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
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Phylogenetic analysis result not found.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800' 
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getNoveltyColor = (score: number) => {
    if (score >= 0.8) return 'text-red-600'
    if (score >= 0.6) return 'text-orange-600'
    if (score >= 0.3) return 'text-yellow-600'
    return 'text-green-600'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Phylogenetic Analysis Results
              </h1>
              <p className="text-gray-600 mt-1">
                Enhanced phylogenetic analysis with novelty detection and geographic mapping
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className={getRiskLevelColor(result.summary.overallRiskLevel)}>
                {result.summary.overallRiskLevel.toUpperCase()} RISK
              </Badge>
              <Button variant="outline" size="sm" onClick={() => setShowShareDialog(true)}>
                <Share className="w-4 h-4 mr-1" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sequences</CardTitle>
              <Dna className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{result.summary.totalSequences}</div>
              <p className="text-xs text-muted-foreground">
                From {result.summary.countriesRepresented} countries
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Novel Strains</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{result.summary.novelStrainsDetected}</div>
              <p className="text-xs text-muted-foreground">
                Requiring investigation
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Host Species</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{result.summary.hostSpecies}</div>
              <p className="text-xs text-muted-foreground">
                Cross-species detected
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tree Quality</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(result.summary.treeQuality * 100)}%</div>
              <p className="text-xs text-muted-foreground">
                Bootstrap support
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tree">Phylogenetic Tree</TabsTrigger>
            <TabsTrigger value="geography">Geographic Distribution</TabsTrigger>
            <TabsTrigger value="novelty">Novel Strains</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Threat Assessment */}
            <ThreatScoreCard threatAssessment={result.threatAssessment} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Analysis Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Analysis Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-500">Processing Time</div>
                      <div className="font-medium">{Math.round(result.processingTime / 60)} minutes</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Input Method</div>
                      <div className="font-medium">{result.inputMethod.replace('_', ' ')}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Completed</div>
                      <div className="font-medium">{formatDate(result.completedAt)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Status</div>
                      <Badge variant="default">{result.status}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tree Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GitBranch className="w-5 h-5 mr-2" />
                    Phylogenetic Tree Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-500">Total Tips</div>
                      <div className="font-medium">{result.phylogeneticTree.treeStatistics.totalTips}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Internal Nodes</div>
                      <div className="font-medium">{result.phylogeneticTree.treeStatistics.internalNodes}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Tree Length</div>
                      <div className="font-medium">{result.phylogeneticTree.treeStatistics.treeLength.toFixed(3)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Clock-likeness</div>
                      <div className="font-medium">{Math.round(result.phylogeneticTree.treeStatistics.clocklikeness * 100)}%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Host Associations */}
            <Card>
              <CardHeader>
                <CardTitle>Host Species Associations</CardTitle>
                <CardDescription>
                  Distribution of pathogen across different host species
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Host Species</TableHead>
                      <TableHead>Count</TableHead>
                      <TableHead>Prevalence</TableHead>
                      <TableHead>Countries</TableHead>
                      <TableHead>Transmission Potential</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.hostAssociations.map((host, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{host.species}</TableCell>
                        <TableCell>{host.count}</TableCell>
                        <TableCell>{host.prevalence.toFixed(1)}%</TableCell>
                        <TableCell>{host.countries.join(', ')}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Progress value={host.transmissionPotential * 100} className="w-16" />
                            <span className="text-sm">{Math.round(host.transmissionPotential * 100)}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Phylogenetic Tree Tab */}
          <TabsContent value="tree" className="space-y-6">
            <InteractiveTree 
              nodes={result.phylogeneticTree.nodes}
              newickFormat={result.phylogeneticTree.newickFormat}
            />
          </TabsContent>

          {/* Geographic Distribution Tab */}
          <TabsContent value="geography" className="space-y-6">
            <GeographicMap 
              distribution={result.geographicDistribution}
              hostAssociations={result.hostAssociations}
            />
          </TabsContent>

          {/* Novel Strains Tab */}
          <TabsContent value="novelty" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Novel Strain Detection
                </CardTitle>
                <CardDescription>
                  Automatically detected novel strains requiring investigation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {result.novelStrains.map((novel, index) => (
                    <div key={index} className="border rounded-lg p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-lg font-medium">{novel.name}</h4>
                          <p className="text-gray-600">{novel.clinicalSignificance}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={novel.pathogenicityRisk === 'high' || novel.pathogenicityRisk === 'critical' ? 'destructive' : 
                                    novel.pathogenicityRisk === 'medium' ? 'secondary' : 'outline'}
                          >
                            {novel.pathogenicityRisk.toUpperCase()}
                          </Badge>
                          <span className={`text-lg font-bold ${getNoveltyColor(novel.noveltyScore)}`}>
                            {Math.round(novel.noveltyScore * 100)}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <div className="text-sm text-gray-500">Clade Assignment</div>
                          <div className="font-medium">{novel.cladeAssignment}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Novelty Score</div>
                          <div className="font-medium">{novel.noveltyScore.toFixed(3)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Mutation Profile</div>
                          <div className="font-medium">{novel.mutationProfile.join(', ')}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Host & Location</div>
                          <div className="font-medium">{novel.hostSpecies}, {novel.geographicOrigin}</div>
                        </div>
                      </div>
                      
                      {novel.pathogenicityRisk === 'critical' && (
                        <Alert>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <strong>Critical Risk Strain:</strong> This novel strain shows high pathogenicity risk. 
                            Enhanced surveillance and containment measures recommended.
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="grid gap-6">
              {result.insights.map((insight, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          {insight.type === 'novel_strain' && <Shield className="w-5 h-5 mr-2" />}
                          {insight.type === 'geographic_cluster' && <MapPin className="w-5 h-5 mr-2" />}
                          {insight.type === 'host_jump' && <Users className="w-5 h-5 mr-2" />}
                          {insight.type === 'temporal_trend' && <TrendingUp className="w-5 h-5 mr-2" />}
                          {insight.title}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {insight.description}
                        </CardDescription>
                      </div>
                      <Badge 
                        className={getRiskLevelColor(insight.severity)}
                      >
                        {insight.severity.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-medium mb-2">Description</h5>
                        <p className="text-sm text-gray-600">{insight.description}</p>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2">Actionable Steps</h5>
                        <ul className="space-y-1">
                          {insight.actionableSteps.map((step, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-start">
                              <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Share Dialog */}
        <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share Phylogenetic Analysis</DialogTitle>
              <DialogDescription>
                Share these phylogenetic analysis results with colleagues or collaborators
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
      </div>
    </div>
  )
} 