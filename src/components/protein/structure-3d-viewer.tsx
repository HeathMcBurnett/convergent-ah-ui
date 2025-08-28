'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { RotateCcw, ZoomIn, ZoomOut, Download, Maximize, Eye, EyeOff } from 'lucide-react'
import { BindingSite, FunctionalDomain } from '@/lib/mock-data'

interface Structure3DViewerProps {
  proteinName: string
  globalConfidence: number
  predictionMethod: string
  bindingSites: BindingSite[]
  functionalDomains: FunctionalDomain[]
  qualityMetrics: {
    clashScore: number
    ramachandranFavored: number
    geometryScore: number
    physicsScore: number
  }
}

export function Structure3DViewer({ 
  proteinName, 
  globalConfidence,
  predictionMethod,
  bindingSites,
  functionalDomains,
  qualityMetrics 
}: Structure3DViewerProps) {
  const [viewMode, setViewMode] = useState<'cartoon' | 'surface' | 'sticks' | 'spheres'>('cartoon')
  const [colorScheme, setColorScheme] = useState<'confidence' | 'structure' | 'domains' | 'binding'>('confidence')
  const [showBindingSites, setShowBindingSites] = useState(true)
  const [showDomains, setShowDomains] = useState(true)
  const [selectedSite, setSelectedSite] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      {/* Structure Info Header */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Global Confidence</p>
              <p className="text-2xl font-bold text-blue-600">{globalConfidence}%</p>
              <Progress value={globalConfidence} className="mt-2 h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Method</p>
              <Badge variant="secondary" className="mt-1">
                {predictionMethod.toUpperCase()}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Binding Sites</p>
              <p className="text-2xl font-bold text-purple-600">{bindingSites.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Domains</p>
              <p className="text-2xl font-bold text-green-600">{functionalDomains.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 3D Viewer */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{proteinName} - 3D Structure</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    PDB
                  </Button>
                  <Button variant="outline" size="sm">
                    <Maximize className="w-4 h-4 mr-1" />
                    Fullscreen
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Mock 3D Viewer */}
              <div className="relative bg-black rounded-lg" style={{ height: '500px' }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-64 h-64 mx-auto mb-4 relative">
                      {/* Mock protein structure representation */}
                      <svg viewBox="0 0 200 200" className="w-full h-full">
                        {/* Alpha helices */}
                        <g transform="translate(50,50)">
                          <rect x="0" y="0" width="100" height="15" rx="7" fill="#FF6B6B" opacity="0.8" />
                          <rect x="0" y="20" width="80" height="15" rx="7" fill="#FF6B6B" opacity="0.8" />
                          <rect x="20" y="40" width="60" height="15" rx="7" fill="#FF6B6B" opacity="0.8" />
                        </g>
                        
                        {/* Beta sheets */}
                        <g transform="translate(30,80)">
                          <rect x="0" y="0" width="80" height="8" fill="#4ECDC4" opacity="0.8" />
                          <rect x="0" y="12" width="70" height="8" fill="#4ECDC4" opacity="0.8" />
                          <rect x="10" y="24" width="60" height="8" fill="#4ECDC4" opacity="0.8" />
                        </g>
                        
                        {/* Loops/coils */}
                        <path d="M 50 130 Q 100 110 150 130 Q 120 150 90 140 Q 60 150 50 130" 
                              fill="none" stroke="#45B7D1" strokeWidth="6" opacity="0.8" />
                        
                        {/* Binding sites */}
                        {showBindingSites && (
                          <>
                            <circle cx="120" cy="60" r="8" fill="#FFD700" opacity="0.9" stroke="#FFA500" strokeWidth="2" />
                            <circle cx="80" cy="140" r="6" fill="#FFD700" opacity="0.9" stroke="#FFA500" strokeWidth="2" />
                          </>
                        )}
                      </svg>
                    </div>
                    <p className="text-sm opacity-75">Interactive 3D Structure Viewer</p>
                    <p className="text-xs opacity-50 mt-1">
                      Confidence coloring: Red (high) → Yellow (medium) → Blue (low)
                    </p>
                  </div>
                </div>

                {/* Viewer Controls */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Button variant="secondary" size="sm">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                  <Button variant="secondary" size="sm">
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                  <Button variant="secondary" size="sm">
                    <ZoomOut className="w-4 h-4" />
                  </Button>
                </div>

                {/* Color Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 rounded-lg p-3 text-xs text-black">
                  <div className="font-medium mb-2">Confidence Scale</div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>High (&gt;90%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                    <span>Medium (70-90%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span>Low (&lt;70%)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Display Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">View Mode</Label>
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cartoon">Cartoon</SelectItem>
                    <SelectItem value="surface">Surface</SelectItem>
                    <SelectItem value="sticks">Sticks</SelectItem>
                    <SelectItem value="spheres">Spheres</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium">Color Scheme</Label>
                <Select value={colorScheme} onValueChange={(value: any) => setColorScheme(value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="confidence">Confidence</SelectItem>
                    <SelectItem value="structure">Structure Type</SelectItem>
                    <SelectItem value="domains">Functional Domains</SelectItem>
                    <SelectItem value="binding">Binding Sites</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Show Binding Sites</Label>
                <Switch 
                  checked={showBindingSites} 
                  onCheckedChange={setShowBindingSites}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Show Domains</Label>
                <Switch 
                  checked={showDomains} 
                  onCheckedChange={setShowDomains}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quality Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Ramachandran Favored</span>
                  <span>{qualityMetrics.ramachandranFavored}%</span>
                </div>
                <Progress value={qualityMetrics.ramachandranFavored} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Geometry Score</span>
                  <span>{qualityMetrics.geometryScore}%</span>
                </div>
                <Progress value={qualityMetrics.geometryScore} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Physics Score</span>
                  <span>{qualityMetrics.physicsScore}%</span>
                </div>
                <Progress value={qualityMetrics.physicsScore} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Clash Score</span>
                  <span className="text-green-600">{qualityMetrics.clashScore}</span>
                </div>
                <div className="text-xs text-gray-500">Lower is better</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Binding Sites and Domains */}
      <Tabs defaultValue="binding-sites" className="space-y-4">
        <TabsList>
          <TabsTrigger value="binding-sites">Binding Sites</TabsTrigger>
          <TabsTrigger value="domains">Functional Domains</TabsTrigger>
        </TabsList>

        <TabsContent value="binding-sites" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bindingSites.map((site) => (
              <Card key={site.id} className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setSelectedSite(selectedSite === site.id ? null : site.id)}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={site.siteType === 'active_site' ? 'default' : 'secondary'}>
                      {site.siteType.replace('_', ' ')}
                    </Badge>
                    <span className="text-sm text-gray-600">{site.confidence}% confidence</span>
                  </div>
                  <h4 className="font-medium mb-1">{site.description}</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    {site.residues.length} residues involved
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Druggability: {site.druggability}%</span>
                    <Button variant="ghost" size="sm">
                      {selectedSite === site.id ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="domains" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {functionalDomains.map((domain, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{domain.name}</h4>
                    <Badge variant="outline">{domain.confidence}% confidence</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{domain.function}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Position:</span>
                      <span>{domain.startPosition}-{domain.endPosition}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Conservation:</span>
                      <span>{domain.conservationScore}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Drug Target Potential:</span>
                      <span className={`font-medium ${domain.drugTargetPotential > 80 ? 'text-green-600' : domain.drugTargetPotential > 60 ? 'text-yellow-600' : 'text-gray-600'}`}>
                        {domain.drugTargetPotential}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
} 