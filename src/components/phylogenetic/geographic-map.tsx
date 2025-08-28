'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { GeographicDistribution, HostAssociation } from '@/lib/mock-data'
import { 
  MapPin, 
  Globe, 
  Download, 
  Layers,
  Users,
  AlertTriangle,
  Filter
} from 'lucide-react'

interface GeographicMapProps {
  distribution: GeographicDistribution[]
  hostAssociations: HostAssociation[]
  width?: number
  height?: number
}

type MapLayer = 'strains' | 'hosts' | 'risk' | 'novel'

export function GeographicMap({ 
  distribution, 
  hostAssociations, 
  width = 800, 
  height = 500 
}: GeographicMapProps) {
  const [activeLayers, setActiveLayers] = useState<MapLayer[]>(['strains', 'risk'])
  const [selectedCountry, setSelectedCountry] = useState<GeographicDistribution | null>(null)
  const [hoveredCountry, setHoveredCountry] = useState<GeographicDistribution | null>(null)

  const toggleLayer = (layer: MapLayer) => {
    setActiveLayers(prev => 
      prev.includes(layer) 
        ? prev.filter(l => l !== layer)
        : [...prev, layer]
    )
  }

  const getRiskColor = (level: string): string => {
    switch (level) {
      case 'critical': return '#dc2626'
      case 'high': return '#ea580c'
      case 'medium': return '#d97706'
      case 'low': return '#16a34a'
      default: return '#6b7280'
    }
  }

  const getStrainIntensity = (count: number, maxCount: number): number => {
    return Math.max(0.3, count / maxCount)
  }

  const maxStrainCount = Math.max(...distribution.map(d => d.strainCount))

  // Simplified world map coordinates for demo
  const worldMapPaths = {
    'United States': 'M 200 200 L 350 180 L 380 220 L 320 280 L 180 270 Z',
    'China': 'M 500 180 L 580 160 L 600 200 L 560 240 L 480 230 Z',
    'Brazil': 'M 280 320 L 350 300 L 380 360 L 320 400 L 260 380 Z',
    'Denmark': 'M 420 140 L 440 130 L 450 150 L 430 160 Z',
    'United Kingdom': 'M 380 150 L 400 140 L 410 160 L 390 170 Z'
  }

  const getCountryData = (country: string) => {
    return distribution.find(d => d.country === country)
  }

  const handleExportMap = () => {
    // Export functionality would be implemented here
    console.log('Exporting map...')
  }

  return (
    <div className="space-y-4">
      {/* Map Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Layers:</span>
            {[
              { key: 'strains' as MapLayer, label: 'Strain Count', icon: MapPin },
              { key: 'hosts' as MapLayer, label: 'Host Species', icon: Users },
              { key: 'risk' as MapLayer, label: 'Risk Level', icon: AlertTriangle },
              { key: 'novel' as MapLayer, label: 'Novel Strains', icon: AlertTriangle }
            ].map(({ key, label, icon: Icon }) => (
              <Button
                key={key}
                variant={activeLayers.includes(key) ? 'default' : 'outline'}
                size="sm"
                onClick={() => toggleLayer(key)}
                className="text-xs"
              >
                <Icon className="w-3 h-3 mr-1" />
                {label}
              </Button>
            ))}
          </div>
        </div>

        <Button variant="outline" size="sm" onClick={handleExportMap}>
          <Download className="w-4 h-4 mr-1" />
          Export Map
        </Button>
      </div>

      {/* Map Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Global Strain Distribution
              </CardTitle>
              <CardDescription>
                Interactive map showing pathogen distribution across {distribution.length} countries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden bg-blue-50">
                <svg
                  width={width}
                  height={height}
                  viewBox="0 0 800 500"
                  className="w-full h-full"
                >
                  {/* Ocean background */}
                  <rect width="100%" height="100%" fill="#dbeafe" />
                  
                  {/* Simplified continents outline */}
                  <g stroke="#94a3b8" strokeWidth="1" fill="#f1f5f9">
                    <path d="M 150 150 L 400 120 L 450 180 L 380 280 L 320 300 L 200 280 L 150 220 Z" />
                    <path d="M 450 140 L 650 120 L 700 200 L 650 260 L 550 280 L 450 240 Z" />
                    <path d="M 250 300 L 400 280 L 450 360 L 380 420 L 280 400 L 250 340 Z" />
                  </g>

                  {/* Country overlays with data */}
                  {Object.entries(worldMapPaths).map(([country, path]) => {
                    const data = getCountryData(country)
                    if (!data) return null

                    const isSelected = selectedCountry?.country === country
                    const isHovered = hoveredCountry?.country === country
                    
                    let fillColor = '#f1f5f9'
                    let strokeColor = '#94a3b8'
                    
                    if (activeLayers.includes('risk')) {
                      fillColor = getRiskColor(data.riskLevel)
                    } else if (activeLayers.includes('strains')) {
                      const intensity = getStrainIntensity(data.strainCount, maxStrainCount)
                      fillColor = `rgba(59, 130, 246, ${intensity})`
                    }

                    if (isSelected || isHovered) {
                      strokeColor = '#1f2937'
                    }

                    return (
                      <g key={country}>
                        <path
                          d={path}
                          fill={fillColor}
                          stroke={strokeColor}
                          strokeWidth={isSelected ? 3 : isHovered ? 2 : 1}
                          className="cursor-pointer transition-all duration-200"
                          onClick={() => setSelectedCountry(data)}
                          onMouseEnter={() => setHoveredCountry(data)}
                          onMouseLeave={() => setHoveredCountry(null)}
                        />
                        
                        {/* Country labels */}
                        <text
                          x={data.coordinates[0]}
                          y={data.coordinates[1]}
                          fontSize="10"
                          fill="#1f2937"
                          textAnchor="middle"
                          className="pointer-events-none font-medium"
                        >
                          {country}
                        </text>
                        
                        {/* Strain count display */}
                        {activeLayers.includes('strains') && (
                          <text
                            x={data.coordinates[0]}
                            y={data.coordinates[1] + 15}
                            fontSize="9"
                            fill="#1f2937"
                            textAnchor="middle"
                            className="pointer-events-none"
                          >
                            {data.strainCount} strains
                          </text>
                        )}

                        {/* Novel strain indicators */}
                        {activeLayers.includes('novel') && data.novelStrains > 0 && (
                          <circle
                            cx={data.coordinates[0] + 20}
                            cy={data.coordinates[1] - 10}
                            r="8"
                            fill="#dc2626"
                            stroke="white"
                            strokeWidth="2"
                          />
                        )}
                        
                        {/* Novel strain count */}
                        {activeLayers.includes('novel') && data.novelStrains > 0 && (
                          <text
                            x={data.coordinates[0] + 20}
                            y={data.coordinates[1] - 6}
                            fontSize="8"
                            fill="white"
                            textAnchor="middle"
                            className="pointer-events-none font-bold"
                          >
                            {data.novelStrains}
                          </text>
                        )}
                      </g>
                    )
                  })}

                  {/* Host species markers */}
                  {activeLayers.includes('hosts') && distribution.map((data, index) => {
                    return data.hostSpecies && data.hostSpecies.length > 0 ? data.hostSpecies.map((host, hostIndex) => (
                      <g key={`${data.country}-${host}`}>
                        <circle
                          cx={data.coordinates[0] + hostIndex * 8 - 10}
                          cy={data.coordinates[1] + 25}
                          r="4"
                          fill={getHostColor(host)}
                          stroke="white"
                          strokeWidth="1"
                        />
                      </g>
                    )) : null
                  })}

                  {/* Tooltip for hovered country */}
                  {hoveredCountry && (
                    <g>
                      <rect
                        x={hoveredCountry.coordinates[0] + 30}
                        y={hoveredCountry.coordinates[1] - 40}
                        width="200"
                        height="80"
                        fill="rgba(0,0,0,0.9)"
                        rx="4"
                        className="pointer-events-none"
                      />
                      <text
                        x={hoveredCountry.coordinates[0] + 40}
                        y={hoveredCountry.coordinates[1] - 20}
                        fontSize="12"
                        fill="white"
                        className="font-bold pointer-events-none"
                      >
                        {hoveredCountry.country}
                      </text>
                      <text
                        x={hoveredCountry.coordinates[0] + 40}
                        y={hoveredCountry.coordinates[1] - 5}
                        fontSize="10"
                        fill="#d1d5db"
                        className="pointer-events-none"
                      >
                        Strains: {hoveredCountry.strainCount}
                      </text>
                      <text
                        x={hoveredCountry.coordinates[0] + 40}
                        y={hoveredCountry.coordinates[1] + 8}
                        fontSize="10"
                        fill="#d1d5db"
                        className="pointer-events-none"
                      >
                        Novel: {hoveredCountry.novelStrains}
                      </text>
                      <text
                        x={hoveredCountry.coordinates[0] + 40}
                        y={hoveredCountry.coordinates[1] + 21}
                        fontSize="10"
                        fill={getRiskColor(hoveredCountry.riskLevel)}
                        className="font-medium pointer-events-none"
                      >
                        Risk: {hoveredCountry.riskLevel.toUpperCase()}
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Country Details Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-sm">
                <MapPin className="w-4 h-4 mr-2" />
                Country Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedCountry ? (
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-500">Country</div>
                    <div className="font-medium">{selectedCountry.country}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Total Strains</div>
                    <div className="text-lg font-bold">{selectedCountry.strainCount}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Novel Strains</div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-red-600">
                        {selectedCountry.novelStrains}
                      </span>
                      {selectedCountry.novelStrains > 0 && (
                        <Badge variant="destructive">Alert</Badge>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Risk Level</div>
                    <Badge 
                      className={
                        selectedCountry.riskLevel === 'critical' ? 'bg-red-100 text-red-800' :
                        selectedCountry.riskLevel === 'high' ? 'bg-orange-100 text-orange-800' :
                        selectedCountry.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }
                    >
                      {selectedCountry.riskLevel.toUpperCase()}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Host Species</div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedCountry.hostSpecies && selectedCountry.hostSpecies.length > 0 ? (
                        selectedCountry.hostSpecies.map((host, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {host}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-gray-400">No host species data available</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-gray-500 text-center py-8">
                  Click on a country to view details
                </div>
              )}
            </CardContent>
          </Card>

          {/* Map Legend */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-sm">
                <Layers className="w-4 h-4 mr-2" />
                Map Legend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeLayers.includes('risk') && (
                  <div>
                    <div className="text-xs font-medium mb-2">Risk Levels</div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-600 rounded"></div>
                        <span className="text-xs">Critical</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-orange-600 rounded"></div>
                        <span className="text-xs">High</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-600 rounded"></div>
                        <span className="text-xs">Medium</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-600 rounded"></div>
                        <span className="text-xs">Low</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeLayers.includes('hosts') && (
                  <div>
                    <div className="text-xs font-medium mb-2">Host Species</div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-xs">Human</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <span className="text-xs">Mink</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                        <span className="text-xs">Wildlife</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeLayers.includes('novel') && (
                  <div>
                    <div className="text-xs font-medium mb-2">Novel Strains</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white"></div>
                      <span className="text-xs">Novel strain count</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function getHostColor(host: string): string {
  const hostColors: Record<string, string> = {
    'Human': '#3b82f6',
    'Mink': '#8b5cf6',
    'Bat': '#6b7280',
    'Avian': '#f59e0b',
    'Swine': '#ec4899',
    'Bovine': '#84cc16',
    'White-tailed deer': '#6366f1',
    'Jaguar': '#f97316'
  }
  return hostColors[host] || '#6b7280'
} 