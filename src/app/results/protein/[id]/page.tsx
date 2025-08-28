'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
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
import { Download, Share, Bookmark, AlertCircle, Clock, Copy, Mail, Link } from 'lucide-react'
import { SecondaryStructureView } from '@/components/protein/secondary-structure-view'
import { Structure3DViewer } from '@/components/protein/structure-3d-viewer'
import { mockProteinStructureResults } from '@/lib/mock-data'
import { ThreatScoreCard } from '@/components/ui/threat-score-card'
import { toast } from 'sonner'

export default function ProteinStructureResultsPage() {
  const params = useParams()
  const [isBookmarked, setIsBookmarked] = useState(false)
  
  // Share modal state
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [shareEmail, setShareEmail] = useState('')
  
  // Get the protein structure result - in real app this would be fetched based on params.id
  const result = mockProteinStructureResults[0]
  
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

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Analysis Not Found</h2>
            <p className="text-gray-600">The requested protein structure analysis could not be found.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{result.proteinName}</h1>
              <p className="text-gray-600 mt-1">Protein Structure Analysis Results</p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={isBookmarked ? 'bg-blue-50 border-blue-200' : ''}
              >
                <Bookmark className={`w-4 h-4 mr-2 ${isBookmarked ? 'fill-blue-600 text-blue-600' : ''}`} />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </Button>
              <Button variant="outline" onClick={() => setShowShareDialog(true)}>
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Global Confidence</p>
                    <p className="text-2xl font-bold text-blue-600">{result.globalConfidence}%</p>
                  </div>
                  <Progress value={result.globalConfidence} className="w-16 h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Sequence Length</p>
                  <p className="text-2xl font-bold text-gray-900">{result.sequenceLength}</p>
                  <p className="text-xs text-gray-500">amino acids</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Prediction Method</p>
                  <Badge variant="secondary" className="mt-1">
                    {result.predictionMethod.toUpperCase()}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Processing Time</p>
                  <div className="flex items-center justify-center mt-1">
                    <Clock className="w-4 h-4 text-gray-500 mr-1" />
                    <span className="text-lg font-semibold">{result.processingTime}min</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Drug Target Score</p>
                  <p className={`text-2xl font-bold ${result.drugTargetAnalysis.druggabilityScore > 80 ? 'text-green-600' : result.drugTargetAnalysis.druggabilityScore > 60 ? 'text-yellow-600' : 'text-gray-600'}`}>
                    {result.drugTargetAnalysis.druggabilityScore}%
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Insights */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">High Confidence Prediction</h4>
                  <p className="text-sm text-blue-800">
                    Global confidence of {result.globalConfidence}% indicates highly reliable structure prediction
                    with well-resolved secondary structure elements.
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Drug Target Potential</h4>
                  <p className="text-sm text-green-800">
                    Therapeutic potential rated as {result.drugTargetAnalysis.therapeuticPotential} 
                    with {result.bindingSites.length} identified binding sites for drug development.
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-medium text-purple-900 mb-2">Functional Domains</h4>
                  <p className="text-sm text-purple-800">
                    {result.functionalDomains.length} functional domains identified, including critical 
                    {result.functionalDomains[0]?.name} with high conservation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="secondary">Secondary Structure</TabsTrigger>
            <TabsTrigger value="3d-structure">3D Structure</TabsTrigger>
            <TabsTrigger value="drug-analysis">Drug Analysis</TabsTrigger>
            <TabsTrigger value="export">Export & Share</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Threat Assessment */}
            <ThreatScoreCard threatAssessment={result.threatAssessment} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sequence Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Sequence Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Amino Acid Sequence</Label>
                    <div className="mt-2 p-3 bg-gray-50 rounded-md font-mono text-xs leading-relaxed max-h-32 overflow-y-auto">
                      {result.sequence.match(/.{1,60}/g)?.map((line, index) => (
                        <div key={index} className="flex">
                          <span className="text-gray-400 w-8 text-right mr-3">
                            {index * 60 + 1}
                          </span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Length:</span>
                      <span className="ml-2 font-medium">{result.sequenceLength} residues</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Method:</span>
                      <span className="ml-2 font-medium">{result.predictionMethod}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quality Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle>Model Quality Assessment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Global Confidence</span>
                      <span className="font-medium">{result.globalConfidence}%</span>
                    </div>
                    <Progress value={result.globalConfidence} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Ramachandran Favored</span>
                      <span className="font-medium">{result.qualityMetrics.ramachandranFavored}%</span>
                    </div>
                    <Progress value={result.qualityMetrics.ramachandranFavored} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Geometry Score</span>
                      <span className="font-medium">{result.qualityMetrics.geometryScore}%</span>
                    </div>
                    <Progress value={result.qualityMetrics.geometryScore} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Physics Score</span>
                      <span className="font-medium">{result.qualityMetrics.physicsScore}%</span>
                    </div>
                    <Progress value={result.qualityMetrics.physicsScore} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Clash Score</span>
                      <span className="font-medium text-green-600">{result.qualityMetrics.clashScore}</span>
                    </div>
                    <p className="text-xs text-gray-500">Lower values indicate better geometry</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="secondary" className="space-y-6">
            <SecondaryStructureView
              elements={result.secondaryStructure.elements}
              helixContent={result.secondaryStructure.helixContent}
              sheetContent={result.secondaryStructure.sheetContent}
              turnContent={result.secondaryStructure.turnContent}
              coilContent={result.secondaryStructure.coilContent}
              overallStability={result.secondaryStructure.overallStability}
            />
          </TabsContent>

          <TabsContent value="3d-structure" className="space-y-6">
            <Structure3DViewer
              proteinName={result.proteinName}
              globalConfidence={result.globalConfidence}
              predictionMethod={result.predictionMethod}
              bindingSites={result.bindingSites}
              functionalDomains={result.functionalDomains}
              qualityMetrics={result.qualityMetrics}
            />
          </TabsContent>

          <TabsContent value="drug-analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Drug Target Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Drug Target Assessment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">
                        {result.drugTargetAnalysis.druggabilityScore}%
                      </p>
                      <p className="text-sm text-blue-800">Druggability Score</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">
                        {result.drugTargetAnalysis.noveltyScore}%
                      </p>
                      <p className="text-sm text-green-800">Novelty Score</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Target Class:</span>
                      <Badge variant="outline">{result.drugTargetAnalysis.targetClass}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Therapeutic Potential:</span>
                      <Badge variant={result.drugTargetAnalysis.therapeuticPotential === 'high' ? 'default' : 'secondary'}>
                        {result.drugTargetAnalysis.therapeuticPotential}
                      </Badge>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Associated Diseases:</p>
                    <div className="flex flex-wrap gap-2">
                      {result.drugTargetAnalysis.diseases.map((disease, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {disease}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Structural Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Structural Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Disulfide Bonds</h4>
                    <div className="space-y-2">
                      {result.structuralFeatures.disulfideBonds.map((bond, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm">Cys{bond.cys1} - Cys{bond.cys2}</span>
                          <Badge variant="outline" className="text-xs">
                            {bond.confidence}% conf.
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Hydrophobic Regions</h4>
                    <div className="space-y-2">
                      {result.structuralFeatures.hydrophobicRegions.map((region, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm">Residues {region.start}-{region.end}</span>
                          <span className="text-xs text-gray-600">Score: {region.score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Flexible Regions</h4>
                    <div className="space-y-2">
                      {result.structuralFeatures.flexibleRegions.map((region, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm">Residues {region.start}-{region.end}</span>
                          <span className="text-xs text-gray-600">Mobility: {region.mobility}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="export" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Download Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDB Structure File
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Analysis Report (PDF)
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Raw Data (JSON)
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download PyMOL Session
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Share & Collaborate</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    <Share className="w-4 h-4 mr-2" />
                    Generate Share Link
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Share className="w-4 h-4 mr-2" />
                    Export to Publication
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Share className="w-4 h-4 mr-2" />
                    Add to Workspace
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
              <DialogTitle>Share Protein Structure Analysis</DialogTitle>
              <DialogDescription>
                Share these protein structure analysis results with colleagues or collaborators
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