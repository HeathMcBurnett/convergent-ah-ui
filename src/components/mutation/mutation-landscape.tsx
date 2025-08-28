'use client'

import React from 'react'
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ZoomIn, ZoomOut, Filter } from 'lucide-react'
import type { MutationVariant } from '@/lib/mock-data'

interface MutationLandscapeProps {
  singleMutants: MutationVariant[]
  doubleMutants: MutationVariant[]
  tripleMutants: MutationVariant[]
  quadrupleMutants: MutationVariant[]
  proteinName: string
}

// Helper function to get severity color
const getSeverityColor = (resistanceScore: number) => {
  if (resistanceScore >= 80) return '#dc2626' // red-600
  if (resistanceScore >= 60) return '#ea580c' // orange-600  
  if (resistanceScore >= 40) return '#d97706' // amber-600
  if (resistanceScore >= 20) return '#65a30d' // lime-600
  return '#16a34a' // green-600
}

// Custom tooltip component
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        <p className="font-semibold text-gray-900">{data.variantName}</p>
        <p className="text-gray-600">Resistance Score: <span className="font-medium">{data.resistanceScore}%</span></p>
        <p className="text-gray-600">Binding Affinity: <span className="font-medium">{data.bindingAffinity}x</span></p>
        <p className="text-gray-600">Stability: <span className="font-medium">{data.structuralStability} ΔΔG</span></p>
        <p className="text-gray-600">Fitness: <span className="font-medium">{data.evolutionaryFitness}</span></p>
        <Badge variant={data.clinicalRelevance === 'critical' ? 'destructive' : 
                       data.clinicalRelevance === 'high' ? 'default' : 'secondary'}>
          {data.clinicalRelevance}
        </Badge>
      </div>
    )
  }
  return null
}

export function MutationLandscape({ 
  singleMutants, 
  doubleMutants, 
  tripleMutants, 
  quadrupleMutants,
  proteinName 
}: MutationLandscapeProps) {
  // Prepare data for visualization
  const prepareScatterData = (mutants: MutationVariant[], mutationType: string) => {
    return mutants.map(mutant => ({
      x: mutant.bindingAffinity,
      y: mutant.resistanceScore,
      z: mutant.structuralStability,
      resistanceScore: mutant.resistanceScore,
      bindingAffinity: mutant.bindingAffinity,
      structuralStability: mutant.structuralStability,
      evolutionaryFitness: mutant.evolutionaryFitness,
      variantName: mutant.variantName,
      clinicalRelevance: mutant.clinicalRelevance,
      mutationType,
      fill: getSeverityColor(mutant.resistanceScore)
    }))
  }

  const singleData = prepareScatterData(singleMutants, 'Single')
  const doubleData = prepareScatterData(doubleMutants, 'Double')
  const tripleData = prepareScatterData(tripleMutants, 'Triple')
  const quadData = prepareScatterData(quadrupleMutants, 'Quadruple')

  // Combine data for overview
  const allData = [...singleData, ...doubleData, ...tripleData, ...quadData]

  // Summary statistics
  const totalMutants = allData.length
  const highRiskMutants = allData.filter(m => m.resistanceScore >= 80).length
  const criticalMutants = allData.filter(m => m.clinicalRelevance === 'critical').length

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{totalMutants}</div>
            <p className="text-xs text-muted-foreground">Total Variants Analyzed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-600">{highRiskMutants}</div>
            <p className="text-xs text-muted-foreground">High-Risk (≥80% Resistance)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">{criticalMutants}</div>
            <p className="text-xs text-muted-foreground">Critical Clinical Relevance</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{proteinName.split(' ').length}</div>
            <p className="text-xs text-muted-foreground">Target Domains</p>
          </CardContent>
        </Card>
      </div>

      {/* Mutation Landscape Visualization */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Mutation Landscape - {proteinName}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Resistance score vs. binding affinity change for all analyzed variants
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <ZoomIn className="w-4 h-4 mr-2" />
                Zoom
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="single">Single Mutants</TabsTrigger>
              <TabsTrigger value="double">Double Mutants</TabsTrigger>
              <TabsTrigger value="triple">Triple Mutants</TabsTrigger>
              <TabsTrigger value="quadruple">Quadruple+</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <ResponsiveContainer width="100%" height={500}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis 
                    dataKey="x"
                    type="number"
                    domain={['dataMin - 0.5', 'dataMax + 0.5']}
                    name="Binding Affinity Change (fold)"
                    label={{ value: 'Binding Affinity Change (fold)', position: 'insideBottom', offset: -10 }}
                  />
                  <YAxis 
                    dataKey="y"
                    type="number"
                    domain={[0, 100]}
                    name="Resistance Score (%)"
                    label={{ value: 'Resistance Score (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Scatter name="Single Mutants" data={singleData} fill="#3b82f6" />
                  <Scatter name="Double Mutants" data={doubleData} fill="#f59e0b" />
                  <Scatter name="Triple Mutants" data={tripleData} fill="#ef4444" />
                  <Scatter name="Quadruple+ Mutants" data={quadData} fill="#8b5cf6" />
                </ScatterChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="single">
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis 
                    dataKey="x"
                    type="number"
                    domain={['dataMin - 0.5', 'dataMax + 0.5']}
                    name="Binding Affinity Change"
                    label={{ value: 'Binding Affinity Change (fold)', position: 'insideBottom', offset: -10 }}
                  />
                  <YAxis 
                    dataKey="y"
                    type="number"
                    domain={[0, 100]}
                    name="Resistance Score"
                    label={{ value: 'Resistance Score (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Scatter name="Single Mutants" data={singleData} fill="#3b82f6" />
                </ScatterChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="double">
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis 
                    dataKey="x"
                    type="number"
                    domain={['dataMin - 0.5', 'dataMax + 0.5']}
                    name="Binding Affinity Change"
                    label={{ value: 'Binding Affinity Change (fold)', position: 'insideBottom', offset: -10 }}
                  />
                  <YAxis 
                    dataKey="y"
                    type="number"
                    domain={[0, 100]}
                    name="Resistance Score"
                    label={{ value: 'Resistance Score (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Scatter name="Double Mutants" data={doubleData} fill="#f59e0b" />
                </ScatterChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="triple">
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis 
                    dataKey="x"
                    type="number"
                    domain={['dataMin - 0.5', 'dataMax + 0.5']}
                    name="Binding Affinity Change"
                    label={{ value: 'Binding Affinity Change (fold)', position: 'insideBottom', offset: -10 }}
                  />
                  <YAxis 
                    dataKey="y"
                    type="number"
                    domain={[0, 100]}
                    name="Resistance Score"
                    label={{ value: 'Resistance Score (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Scatter name="Triple Mutants" data={tripleData} fill="#ef4444" />
                </ScatterChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="quadruple">
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis 
                    dataKey="x"
                    type="number"
                    domain={['dataMin - 0.5', 'dataMax + 0.5']}
                    name="Binding Affinity Change"
                    label={{ value: 'Binding Affinity Change (fold)', position: 'insideBottom', offset: -10 }}
                  />
                  <YAxis 
                    dataKey="y"
                    type="number"
                    domain={[0, 100]}
                    name="Resistance Score"
                    label={{ value: 'Resistance Score (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Scatter name="Quadruple+ Mutants" data={quadData} fill="#8b5cf6" />
                </ScatterChart>
              </ResponsiveContainer>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Color Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-600"></div>
              <span className="text-sm">High Risk (≥80%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-600"></div>
              <span className="text-sm">Moderate Risk (60-79%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-amber-600"></div>
              <span className="text-sm">Low Risk (40-59%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-lime-600"></div>
              <span className="text-sm">Minimal Risk (20-39%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-600"></div>
              <span className="text-sm">No Risk (<20%)</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 