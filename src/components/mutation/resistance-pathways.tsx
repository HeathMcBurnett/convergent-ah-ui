'use client'

import React from 'react'
import { ResponsiveContainer, Sankey, Tooltip } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { AlertTriangle, TrendingUp, Clock, Shield } from 'lucide-react'
import type { ResistancePathway, MutationVariant } from '@/lib/mock-data'

interface ResistancePathwaysProps {
  pathways: ResistancePathway[]
  emergentVariants: MutationVariant[]
}

// Helper function for severity badge
const getSeverityBadge = (probability: number) => {
  if (probability >= 0.8) return <Badge variant="destructive">Critical</Badge>
  if (probability >= 0.6) return <Badge variant="default">High</Badge>
  if (probability >= 0.4) return <Badge variant="secondary">Medium</Badge>
  return <Badge variant="outline">Low</Badge>
}

// Custom tooltip for pathway visualization
const PathwayTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm">
        <p className="font-semibold text-gray-900">{data.name}</p>
        <p className="text-gray-600">Probability: <span className="font-medium">{(data.value * 100).toFixed(1)}%</span></p>
      </div>
    )
  }
  return null
}

export function ResistancePathways({ pathways, emergentVariants }: ResistancePathwaysProps) {
  // Prepare data for Sankey diagram
  const prepareSankeyData = () => {
    const nodes: Array<{ name: string }> = []
    const links: Array<{ source: number, target: number, value: number }> = []
    
    pathways.forEach((pathway, pathwayIndex) => {
      // Add wild-type as source
      const wildTypeIndex = nodes.findIndex(n => n.name === 'Wild Type')
      if (wildTypeIndex === -1) {
        nodes.push({ name: 'Wild Type' })
      }
      
      // Add intermediate steps
      pathway.intermediateSteps.forEach((step, stepIndex) => {
        const stepName = step.variantName
        const existingIndex = nodes.findIndex(n => n.name === stepName)
        if (existingIndex === -1) {
          nodes.push({ name: stepName })
        }
      })
      
      // Add final resistant form
      const finalName = pathway.finalResistantForm.variantName
      const finalIndex = nodes.findIndex(n => n.name === finalName)
      if (finalIndex === -1) {
        nodes.push({ name: finalName })
      }
      
      // Create links
      let sourceIndex = nodes.findIndex(n => n.name === 'Wild Type')
      pathway.intermediateSteps.forEach((step, stepIndex) => {
        const targetIndex = nodes.findIndex(n => n.name === step.variantName)
        links.push({
          source: sourceIndex,
          target: targetIndex,
          value: pathway.pathwayProbability * step.emergenceProbability
        })
        sourceIndex = targetIndex
      })
      
      // Link to final form
      const finalTargetIndex = nodes.findIndex(n => n.name === finalName)
      links.push({
        source: sourceIndex,
        target: finalTargetIndex,
        value: pathway.pathwayProbability * pathway.finalResistantForm.emergenceProbability
      })
    })
    
    return { nodes, links }
  }

  const sankeyData = prepareSankeyData()

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{pathways.length}</div>
            <p className="text-xs text-muted-foreground">Resistance Pathways</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-600">
              {pathways.filter(p => p.pathwayProbability >= 0.7).length}
            </div>
            <p className="text-xs text-muted-foreground">High-Probability Pathways</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">{emergentVariants.length}</div>
            <p className="text-xs text-muted-foreground">Novel Variants Predicted</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">
              {Math.max(...pathways.map(p => p.resistanceBarrier))}
            </div>
            <p className="text-xs text-muted-foreground">Max Resistance Barrier</p>
          </CardContent>
        </Card>
      </div>

      {/* Resistance Pathway Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Evolutionary Resistance Pathways
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Predicted evolution routes from wild-type to drug-resistant variants
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {pathways.map((pathway, index) => (
              <div key={pathway.pathwayId} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{pathway.pathwayName}</h3>
                    <p className="text-sm text-muted-foreground">
                      Resistance Barrier: {pathway.resistanceBarrier} mutations
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getSeverityBadge(pathway.pathwayProbability)}
                    <span className="text-sm font-medium">
                      {(pathway.pathwayProbability * 100).toFixed(1)}% probability
                    </span>
                  </div>
                </div>

                {/* Pathway Steps */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Wild Type
                  </div>
                  
                  {pathway.intermediateSteps.map((step, stepIndex) => (
                    <div key={step.id}>
                      <div className="flex items-center gap-2 ml-4">
                        <div className="w-1 h-8 bg-gray-300"></div>
                      </div>
                      <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3 ml-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="font-medium">{step.variantName}</span>
                          <Badge variant="outline">Step {stepIndex + 1}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Resistance: {step.resistanceScore}%</span>
                          <span>Emergence: {(step.emergenceProbability * 100).toFixed(1)}%</span>
                          <span>Time: {step.timeToEmergence.toFixed(1)}mo</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="flex items-center gap-2 ml-4">
                    <div className="w-1 h-8 bg-gray-300"></div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-red-50 border border-red-200 rounded-lg p-3 ml-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                      <span className="font-medium">{pathway.finalResistantForm.variantName}</span>
                      <Badge variant="destructive">Final Resistant Form</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Resistance: {pathway.finalResistantForm.resistanceScore}%</span>
                      <span>Clinical: {pathway.finalResistantForm.clinicalRelevance}</span>
                    </div>
                  </div>
                </div>

                {/* Pathway Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <TrendingUp className="w-4 h-4" />
                      Pathway Probability
                    </div>
                    <Progress value={pathway.pathwayProbability * 100} className="h-2" />
                    <span className="text-xs text-muted-foreground">
                      {(pathway.pathwayProbability * 100).toFixed(1)}%
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      Clinical Detectability
                    </div>
                    <Progress value={pathway.clinicalDetectability * 100} className="h-2" />
                    <span className="text-xs text-muted-foreground">
                      {(pathway.clinicalDetectability * 100).toFixed(1)}%
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Shield className="w-4 h-4" />
                      Resistance Barrier
                    </div>
                    <Progress value={(pathway.resistanceBarrier / 5) * 100} className="h-2" />
                    <span className="text-xs text-muted-foreground">
                      {pathway.resistanceBarrier} mutations required
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergent Variants Prediction */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Novel Variant Predictions
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            AI-predicted variants not yet observed in nature
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {emergentVariants.map((variant, index) => (
              <div key={variant.id} className="border rounded-lg p-4 bg-yellow-50 border-yellow-200">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{variant.variantName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {variant.mutations.map(m => `${m.wildTypeResidue}${m.position}${m.mutantResidue}`).join(', ')}
                    </p>
                  </div>
                  <Badge variant="outline" className="bg-yellow-100">
                    Novel Prediction
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Resistance Score:</span>
                    <div className="font-medium text-red-600">{variant.resistanceScore}%</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Emergence Probability:</span>
                    <div className="font-medium">{(variant.emergenceProbability * 100).toFixed(1)}%</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Time to Emergence:</span>
                    <div className="font-medium">{variant.timeToEmergence.toFixed(1)} months</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Clinical Relevance:</span>
                    <div className="font-medium capitalize">{variant.clinicalRelevance}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 