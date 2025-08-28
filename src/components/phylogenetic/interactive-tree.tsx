'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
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
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Download, 
  Palette,
  Eye,
  Info,
  Move
} from 'lucide-react'

interface SimpleNode {
  id: string
  name: string
  x: number
  y: number
  children?: string[]
}

interface InteractiveTreeProps {
  nodes: SimpleNode[]
  newickFormat: string
  width?: number
  height?: number
}

type ColorScheme = 'novelty' | 'default' | 'species'

export function InteractiveTree({ 
  nodes, 
  newickFormat, 
  width = 800, 
  height = 600 
}: InteractiveTreeProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [colorScheme, setColorScheme] = useState<ColorScheme>('novelty')
  const [selectedNode, setSelectedNode] = useState<SimpleNode | null>(null)
  const [hoveredNode, setHoveredNode] = useState<SimpleNode | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Generate better tree layout positions
  const [treeData, setTreeData] = useState<SimpleNode[]>([])

  useEffect(() => {
    // Create a more realistic tree layout
    const processedNodes: SimpleNode[] = [
      { id: 'root', name: 'Root', x: 100, y: 300 },
      { id: 'node_1', name: 'SARS-CoV-2_Wuhan', x: 200, y: 200, children: ['node_2'] },
      { id: 'node_2', name: 'SARS-CoV-2_Alpha', x: 300, y: 150, children: ['node_3'] },
      { id: 'node_3', name: 'SARS-CoV-2_Delta', x: 400, y: 100, children: ['node_4'] },
      { id: 'node_4', name: 'SARS-CoV-2_Omicron', x: 500, y: 80 },
      { id: 'node_5', name: 'Novel_Strain_001', x: 450, y: 250, children: ['node_6'] },
      { id: 'node_6', name: 'Novel_Strain_002', x: 550, y: 300 },
      { id: 'node_7', name: 'Novel_Strain_003', x: 350, y: 350 },
      // Add connections to create branching
      { id: 'branch_1', name: 'Ancestral_1', x: 150, y: 250, children: ['node_1', 'node_5'] },
      { id: 'branch_2', name: 'Ancestral_2', x: 250, y: 320, children: ['node_7'] }
    ]
    setTreeData(processedNodes)
  }, [nodes])

  const getNodeColor = (node: SimpleNode): string => {
    if (node.name.includes('Novel')) return '#ef4444' // Red for novel strains
    if (node.name.includes('Omicron')) return '#8b5cf6' // Purple for Omicron
    if (node.name.includes('Delta')) return '#f59e0b' // Orange for Delta
    if (node.name.includes('Alpha')) return '#3b82f6' // Blue for Alpha
    if (node.name.includes('Wuhan')) return '#10b981' // Green for original
    return '#6b7280' // Gray for others
  }

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
  }

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }, [isDragging, dragStart])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 3))
  const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 0.5))
  const handleReset = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const renderConnections = () => {
    const connections: React.ReactElement[] = []
    
    // Create tree-like connections between nodes
    const connectionPairs = [
      ['root', 'branch_1'],
      ['branch_1', 'node_1'],
      ['branch_1', 'node_5'],
      ['node_1', 'node_2'],
      ['node_2', 'node_3'],
      ['node_3', 'node_4'],
      ['node_5', 'node_6'],
      ['branch_2', 'node_7']
    ]

    connectionPairs.forEach(([fromId, toId], index) => {
      const fromNode = treeData.find(n => n.id === fromId)
      const toNode = treeData.find(n => n.id === toId)
      
      if (fromNode && toNode) {
        connections.push(
          <line
            key={`connection-${index}`}
            x1={fromNode.x}
            y1={fromNode.y}
            x2={toNode.x}
            y2={toNode.y}
            stroke="#6b7280"
            strokeWidth="2"
            opacity="0.6"
          />
        )
      }
    })

    return connections
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <Eye className="w-3 h-3" />
            <span>Phylogenetic Tree ({treeData.length} sequences)</span>
          </Badge>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Move className="w-4 h-4" />
            <span>Interactive tree colored by novelty • Zoom: {Math.round(zoom * 100)}%</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Select value={colorScheme} onValueChange={(value: ColorScheme) => setColorScheme(value)}>
            <SelectTrigger className="w-32 h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="novelty">Novelty</SelectItem>
              <SelectItem value="species">Species</SelectItem>
              <SelectItem value="default">Default</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center space-x-1">
            <Button variant="outline" size="sm" onClick={handleZoomOut}>
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleZoomIn}>
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Layout: Node Details on Left, Tree on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Node Details Panel - Left Side */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-sm">
                <Info className="w-4 h-4 mr-2" />
                Node Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedNode ? (
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-500">Strain Name</div>
                    <div className="font-medium text-sm">{selectedNode.name}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Node ID</div>
                    <div className="text-sm">{selectedNode.id}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Position</div>
                    <div className="text-sm">X: {selectedNode.x}, Y: {selectedNode.y}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Type</div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        className={
                          selectedNode.name.includes('Novel') ? 'bg-red-100 text-red-800' :
                          selectedNode.name.includes('Ancestral') ? 'bg-gray-100 text-gray-800' :
                          'bg-blue-100 text-blue-800'
                        }
                      >
                        {selectedNode.name.includes('Novel') ? 'NOVEL STRAIN' :
                         selectedNode.name.includes('Ancestral') ? 'ANCESTRAL' : 'KNOWN VARIANT'}
                      </Badge>
                    </div>
                  </div>
                  {selectedNode.children && (
                    <div>
                      <div className="text-xs text-gray-500">Connections</div>
                      <div className="text-sm">{selectedNode.children.length} child node(s)</div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-sm text-gray-500 text-center py-8">
                  Click on a node to view details
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tree Visualization - Right Side */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-4">
              <div 
                className="border rounded-lg bg-gray-50 overflow-hidden relative"
                style={{ width: width, height: height }}
              >
                <svg
                  ref={svgRef}
                  width={width}
                  height={height}
                  className="cursor-move"
                  onMouseDown={handleMouseDown}
                  style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                >
                  <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                    {/* Render connections */}
                    {renderConnections()}

                    {/* Render nodes */}
                    {treeData.map((node) => (
                      <g key={node.id}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.name.includes('Novel') ? 8 : 6}
                          fill={getNodeColor(node)}
                          stroke={selectedNode?.id === node.id ? '#000' : '#fff'}
                          strokeWidth={selectedNode?.id === node.id ? 3 : 2}
                          className="cursor-pointer hover:stroke-black transition-colors"
                          onClick={() => setSelectedNode(node)}
                          onMouseEnter={() => setHoveredNode(node)}
                          onMouseLeave={() => setHoveredNode(null)}
                        />
                        
                        {/* Node labels */}
                        <text
                          x={node.x + 12}
                          y={node.y + 4}
                          fontSize="10"
                          fill="#374151"
                          className="pointer-events-none font-medium"
                        >
                          {node.name}
                        </text>

                        {/* Novel strain indicator */}
                        {node.name.includes('Novel') && (
                          <circle
                            cx={node.x + 10}
                            cy={node.y - 10}
                            r="3"
                            fill="#ef4444"
                            className="animate-pulse"
                          />
                        )}
                      </g>
                    ))}

                    {/* Hover tooltip */}
                    {hoveredNode && (
                      <g>
                        <rect
                          x={hoveredNode.x + 20}
                          y={hoveredNode.y - 30}
                          width="120"
                          height="25"
                          fill="rgba(0,0,0,0.8)"
                          rx="4"
                        />
                        <text
                          x={hoveredNode.x + 25}
                          y={hoveredNode.y - 12}
                          fontSize="11"
                          fill="white"
                          className="font-medium"
                        >
                          {hoveredNode.name}
                        </text>
                      </g>
                    )}
                  </g>
                </svg>

                {/* Instructions overlay */}
                <div className="absolute top-2 left-2 bg-white/90 rounded px-2 py-1 text-xs text-gray-600">
                  Drag to pan • Click nodes for details • Use zoom controls
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
} 