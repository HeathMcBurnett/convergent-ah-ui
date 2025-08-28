'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navigation } from '@/components/layout/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  AlertTriangle, 
  TrendingUp, 
  Zap,
  Shield,
  Eye,
  BarChart3,
  Network,
  FlaskConical,
  Copy,
  Mail,
  Link
} from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts'
import { mockMutationResults, type MutationEngineResult } from '@/lib/mock-data'
import { ResistancePathways } from '@/components/mutation/resistance-pathways'
import { ThreatScoreCard } from '@/components/ui/threat-score-card'
import { toast } from 'sonner'

export default function MutationResultsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  
  // Share modal state
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [shareEmail, setShareEmail] = useState('')
  
  // In real app, fetch by params.id
  const result: MutationEngineResult = mockMutationResults[0]
  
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

  // Prepare chart data
  const mutationTypeData = [
    { name: 'Single', count: result.singleMutants.length, high: result.singleMutants.filter(m => m.resistanceScore >= 80).length },
    { name: 'Double', count: result.doubleMutants.length, high: result.doubleMutants.filter(m => m.resistanceScore >= 80).length },
    { name: 'Triple', count: result.tripleMutants.length, high: result.tripleMutants.filter(m => m.resistanceScore >= 80).length },
    { name: 'Quadruple+', count: result.quadrupleMutants.length, high: result.quadrupleMutants.filter(m => m.resistanceScore >= 80).length }
  ]

  const clinicalRelevanceData = [
    { name: 'Critical', value: [...result.singleMutants, ...result.doubleMutants, ...result.tripleMutants, ...result.quadrupleMutants].filter(m => m.clinicalRelevance === 'critical').length, color: '#dc2626' },
    { name: 'High', value: [...result.singleMutants, ...result.doubleMutants, ...result.tripleMutants, ...result.quadrupleMutants].filter(m => m.clinicalRelevance === 'high').length, color: '#ea580c' },
    { name: 'Medium', value: [...result.singleMutants, ...result.doubleMutants, ...result.tripleMutants, ...result.quadrupleMutants].filter(m => m.clinicalRelevance === 'medium').length, color: '#d97706' },
    { name: 'Low', value: [...result.singleMutants, ...result.doubleMutants, ...result.tripleMutants, ...result.quadrupleMutants].filter(m => m.clinicalRelevance === 'low').length, color: '#16a34a' }
  ]

  const allMutants = [...result.singleMutants, ...result.doubleMutants, ...result.tripleMutants, ...result.quadrupleMutants]
  const highRiskMutants = allMutants.filter(m => m.resistanceScore >= 80)
  const criticalMutants = allMutants.filter(m => m.clinicalRelevance === 'critical')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Results
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Computational Mutation Analysis
              </h1>
              <p className="text-gray-600 mt-1">{result.proteinName}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowShareDialog(true)}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">{result.totalVariantsAnalyzed.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Total Variants Analyzed</p>
                </div>
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-red-600">{highRiskMutants.length}</div>
                  <p className="text-xs text-muted-foreground">High-Risk Variants (≥80%)</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-orange-600">{criticalMutants.length}</div>
                  <p className="text-xs text-muted-foreground">Critical Clinical Relevance</p>
                </div>
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-600">{result.predictionConfidence.toFixed(1)}%</div>
                  <p className="text-xs text-muted-foreground">Prediction Confidence</p>
                </div>
                <BarChart3 className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="mutations">Mutation Landscape</TabsTrigger>
            <TabsTrigger value="resistance">Resistance Pathways</TabsTrigger>
            <TabsTrigger value="combinations">Combination Therapy</TabsTrigger>
            <TabsTrigger value="predictions">Drug Predictions</TabsTrigger>
            <TabsTrigger value="export">Export & Share</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="space-y-6">
              {/* Threat Assessment */}
              <ThreatScoreCard threatAssessment={result.threatAssessment} />
              
              {/* Analysis Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Protein Name:</span>
                        <span className="text-sm text-muted-foreground">{result.proteinName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Sequence Length:</span>
                        <span className="text-sm text-muted-foreground">{result.sequenceLength} residues</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Analysis Method:</span>
                        <Badge variant="outline">{result.analysisMethod.replace('_', ' ')}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Processing Time:</span>
                        <span className="text-sm text-muted-foreground">{result.processingTime.toFixed(1)} minutes</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Prediction Confidence:</span>
                        <div className="flex items-center gap-2">
                          <Progress value={result.predictionConfidence} className="w-20 h-2" />
                          <span className="text-sm font-medium">{result.predictionConfidence.toFixed(1)}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Structural Coverage:</span>
                        <div className="flex items-center gap-2">
                          <Progress value={result.structuralCoverage} className="w-20 h-2" />
                          <span className="text-sm font-medium">{result.structuralCoverage.toFixed(1)}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Experimental Validation:</span>
                        <div className="flex items-center gap-2">
                          <Progress value={result.experimentalValidation} className="w-20 h-2" />
                          <span className="text-sm font-medium">{result.experimentalValidation.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Mutation Type Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={mutationTypeData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#3b82f6" name="Total Variants" />
                        <Bar dataKey="high" fill="#dc2626" name="High Risk (≥80%)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Clinical Relevance Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={clinicalRelevanceData}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {clinicalRelevanceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Key Findings */}
              <Card>
                <CardHeader>
                  <CardTitle>Key Findings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-red-900">Critical Resistance Pathway Identified</h4>
                        <p className="text-sm text-red-700 mt-1">
                          Triple mutant K417N+E484K+N501Y shows 89% resistance score with evolutionary pathway probability of 73%
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-blue-900">Novel Variant Prediction</h4>
                        <p className="text-sm text-blue-700 mt-1">
                          F486V variant predicted with 82% resistance score, 34% emergence probability within 12.8 months
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-green-900">Combination Therapy Recommended</h4>
                        <p className="text-sm text-green-700 mt-1">
                          Multi-target antibody cocktail shows 94% effectiveness with 6-mutation resistance barrier
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="mutations">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Network className="w-5 h-5" />
                    Mutation Landscape Analysis
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Interactive visualization of all analyzed variants plotted by resistance score and binding affinity
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-muted-foreground">
                    <Network className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Mutation Landscape visualization component would be rendered here</p>
                    <p className="text-sm">Showing {allMutants.length} variants across all mutation categories</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="resistance">
            <ResistancePathways 
              pathways={result.resistancePathways}
              emergentVariants={result.emergentVariants}
            />
          </TabsContent>

          <TabsContent value="combinations">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FlaskConical className="w-5 h-5" />
                    Combination Therapy Optimization
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    AI-optimized multi-target treatment strategies with enhanced resistance barriers
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {result.combinationTherapies.map((therapy, index) => (
                      <div key={therapy.therapyId} className="border rounded-lg p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{therapy.therapyName}</h3>
                            <p className="text-sm text-muted-foreground">
                              {therapy.targetCombination.length} target combination
                            </p>
                          </div>
                          <Badge variant={therapy.recommendationStrength === 'very_strong' ? 'default' : 'secondary'}>
                            {therapy.recommendationStrength.replace('_', ' ')}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Effectiveness</div>
                            <Progress value={therapy.effectiveness * 100} className="h-2" />
                            <span className="text-xs text-muted-foreground">
                              {(therapy.effectiveness * 100).toFixed(1)}%
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Synergistic Effect</div>
                            <div className="text-lg font-bold text-green-600">{therapy.synergisticEffect}x</div>
                            <span className="text-xs text-muted-foreground">
                              Enhanced potency
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Resistance Barrier</div>
                            <div className="text-lg font-bold text-blue-600">{therapy.resistanceBarrier}</div>
                            <span className="text-xs text-muted-foreground">
                              Mutations required
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Side Effect Profile</div>
                            <Badge variant="outline">{therapy.sideEffectProfile}</Badge>
                            <span className="text-xs text-muted-foreground">
                              Safety profile
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="font-medium">Target Combination:</h4>
                          <div className="flex flex-wrap gap-2">
                            {therapy.targetCombination.map((target, targetIndex) => (
                              <Badge key={target.targetId} variant="outline">
                                {target.targetName}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="predictions">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Drug Resistance Predictions</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Predictive analysis of resistance emergence for current therapeutic targets
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {result.resistancePredictions.map((prediction, index) => (
                      <div key={index} className="border rounded-lg p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{prediction.drugName}</h3>
                          <Badge variant={prediction.resistanceProbability >= 0.7 ? 'destructive' : 'secondary'}>
                            {(prediction.resistanceProbability * 100).toFixed(1)}% resistance probability
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Resistance Probability</div>
                            <Progress value={prediction.resistanceProbability * 100} className="h-2" />
                            <span className="text-xs text-muted-foreground">
                              {(prediction.resistanceProbability * 100).toFixed(1)}%
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Time to Resistance</div>
                            <div className="text-lg font-bold">{prediction.timeToResistance.toFixed(1)}</div>
                            <span className="text-xs text-muted-foreground">months</span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Key Mutations</div>
                            <div className="flex flex-wrap gap-1">
                              {prediction.keyMutations.map((mutation, mutIndex) => (
                                <Badge key={mutIndex} variant="outline" className="text-xs">
                                  {mutation.wildTypeResidue}{mutation.position}{mutation.mutantResidue}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="export">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Export Analysis Results</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Download comprehensive reports and data for further analysis
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="font-medium">Reports</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Executive Summary (PDF)
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Detailed Analysis Report (PDF)
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Publication Figures (PNG/SVG)
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-medium">Data Files</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Mutation Data (CSV)
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Resistance Pathways (JSON)
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Structure Files (PDB)
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="my-6" />
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Sharing Options</h4>
                    <div className="flex gap-2">
                      <Button variant="outline">
                        <Share2 className="w-4 h-4 mr-2" />
                        Generate Share Link
                      </Button>
                      <Button variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        Create Public View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Share Dialog */}
        <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share Mutation Analysis Results</DialogTitle>
              <DialogDescription>
                Share these mutation analysis results with colleagues or collaborators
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