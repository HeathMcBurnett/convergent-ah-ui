'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { SecondaryStructureElement } from '@/lib/mock-data'

interface SecondaryStructureViewProps {
  elements: SecondaryStructureElement[]
  helixContent: number
  sheetContent: number
  turnContent: number
  coilContent: number
  overallStability: number
}

const STRUCTURE_COLORS = {
  'alpha-helix': '#FF6B6B',
  'beta-sheet': '#4ECDC4', 
  'turn': '#45B7D1',
  'coil': '#FFA07A'
}

export function SecondaryStructureView({ 
  elements, 
  helixContent, 
  sheetContent, 
  turnContent, 
  coilContent,
  overallStability 
}: SecondaryStructureViewProps) {
  const compositionData = [
    { name: 'α-Helix', value: helixContent, color: STRUCTURE_COLORS['alpha-helix'] },
    { name: 'β-Sheet', value: sheetContent, color: STRUCTURE_COLORS['beta-sheet'] },
    { name: 'Turns', value: turnContent, color: STRUCTURE_COLORS['turn'] },
    { name: 'Coils', value: coilContent, color: STRUCTURE_COLORS['coil'] }
  ]

  const elementsData = elements.map((element, index) => ({
    name: `${element.type.replace('-', ' ')} ${index + 1}`,
    position: element.startPosition,
    length: element.endPosition - element.startPosition,
    confidence: element.confidence,
    type: element.type
  }))

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">α-Helices</p>
                <p className="text-2xl font-bold text-red-500">{helixContent}%</p>
              </div>
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">β-Sheets</p>
                <p className="text-2xl font-bold text-teal-500">{sheetContent}%</p>
              </div>
              <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-1 bg-teal-500 rounded"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Turns</p>
                <p className="text-2xl font-bold text-blue-500">{turnContent}%</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overall Stability</p>
                <p className="text-2xl font-bold text-green-500">{overallStability}%</p>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="composition" className="space-y-4">
        <TabsList>
          <TabsTrigger value="composition">Composition</TabsTrigger>
          <TabsTrigger value="elements">Structure Elements</TabsTrigger>
          <TabsTrigger value="confidence">Confidence Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="composition" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Secondary Structure Composition</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={compositionData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {compositionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {compositionData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress 
                          value={item.value} 
                          className="w-20 h-2"
                        />
                        <span className="text-sm text-gray-600 w-12">{item.value}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="elements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Structure Elements Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={elementsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis label={{ value: 'Position', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload[0]) {
                        const data = payload[0].payload
                        return (
                          <div className="bg-white p-3 border rounded shadow-lg">
                            <p className="font-medium">{data.name}</p>
                            <p className="text-sm">Position: {data.position} - {data.position + data.length}</p>
                            <p className="text-sm">Length: {data.length} residues</p>
                            <p className="text-sm">Confidence: {data.confidence}%</p>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Bar dataKey="length" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="confidence" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Prediction Confidence</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {elements.map((element, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant="secondary" 
                          style={{ backgroundColor: STRUCTURE_COLORS[element.type] + '20', color: STRUCTURE_COLORS[element.type] }}
                        >
                          {element.type.replace('-', ' ')}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          Residues {element.startPosition}-{element.endPosition}
                        </span>
                      </div>
                      <span className="text-sm font-medium">
                        {element.confidence}% confidence
                      </span>
                    </div>
                    <Progress 
                      value={element.confidence} 
                      className="h-2"
                    />
                    {element.flexibility && (
                      <p className="text-xs text-gray-500 mt-1">
                        Flexibility: {element.flexibility}%
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
} 