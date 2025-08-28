'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  AlertTriangle, 
  Shield, 
  Activity, 
  MapPin, 
  Users, 
  AlertCircle,
  CheckCircle,
  Clock,
  Eye
} from 'lucide-react'
import { ThreatAssessment } from '@/lib/mock-data'

interface ThreatScoreCardProps {
  threatAssessment: ThreatAssessment
  className?: string
}

export function ThreatScoreCard({ threatAssessment, className }: ThreatScoreCardProps) {
  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      case 'minimal': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'critical': return <AlertTriangle className="w-5 h-5" />
      case 'high': return <AlertCircle className="w-5 h-5" />
      case 'medium': return <Activity className="w-5 h-5" />
      case 'low': return <CheckCircle className="w-5 h-5" />
      case 'minimal': return <Shield className="w-5 h-5" />
      default: return <Activity className="w-5 h-5" />
    }
  }

  const getProgressColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      case 'minimal': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const normalizedScore = Math.min((threatAssessment.totalScore / 600) * 100, 100)

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getRiskIcon(threatAssessment.riskLevel)}
            <CardTitle className="text-lg">Threat Assessment</CardTitle>
          </div>
          <Badge className={getRiskLevelColor(threatAssessment.riskLevel)}>
            {threatAssessment.riskLevel.toUpperCase()} RISK
          </Badge>
        </div>
        <CardDescription>
          Standardized risk evaluation for {threatAssessment.pathogenName}
          {threatAssessment.variantName && ` - ${threatAssessment.variantName}`}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Overall Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Total Threat Score</span>
            <span className="text-2xl font-bold">{threatAssessment.totalScore}</span>
          </div>
          <div className="relative">
            <Progress value={normalizedScore} className="h-3" />
            <div 
              className={`absolute top-0 left-0 h-3 rounded-full transition-all duration-300 ${getProgressColor(threatAssessment.riskLevel)}`}
              style={{ width: `${normalizedScore}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Low Risk (0-150)</span>
            <span>High Risk (500-600)</span>
          </div>
        </div>

        <Separator />

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Pathogen Characteristics
            </h4>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Mutation Count:</span>
                <Badge variant="outline" className={getRiskLevelColor(threatAssessment.metrics.mutationCount.category)}>
                  {threatAssessment.metrics.mutationCount.value} ({threatAssessment.metrics.mutationCount.score} pts)
                </Badge>
              </div>
              
              <div className="flex justify-between text-sm">
                <span>Mutation Type:</span>
                <Badge variant="outline" className={getRiskLevelColor(threatAssessment.metrics.mutationType.category)}>
                  T:{threatAssessment.metrics.mutationType.transitions} / Tv:{threatAssessment.metrics.mutationType.transversions} ({threatAssessment.metrics.mutationType.score} pts)
                </Badge>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Geographic & Population Risk
            </h4>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Distribution:</span>
                <Badge variant="outline">
                  {threatAssessment.metrics.distribution.scope} ({threatAssessment.metrics.distribution.score} pts)
                </Badge>
              </div>
              
              <div className="flex justify-between text-sm">
                <span>Human Proximity:</span>
                <Badge variant="outline">
                  {threatAssessment.metrics.humanProximity.environment} ({threatAssessment.metrics.humanProximity.score} pts)
                </Badge>
              </div>
              
              <div className="flex justify-between text-sm">
                <span>Livestock Proximity:</span>
                <Badge variant="outline">
                  {threatAssessment.metrics.livestockProximity.productionType} ({threatAssessment.metrics.livestockProximity.score} pts)
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Spillover Risk */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <Users className="w-4 h-4" />
            Expert Spillover Assessment
          </h4>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Expert Score:</span>
            <div className="flex items-center gap-2">
              <Progress value={threatAssessment.metrics.spilloverRisk.expertScore} className="w-20 h-2" />
              <span className="text-sm font-medium">{threatAssessment.metrics.spilloverRisk.expertScore}/100</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Confidence:</span>
            <span className="text-sm font-medium">{(threatAssessment.metrics.spilloverRisk.confidence * 100).toFixed(1)}%</span>
          </div>
          
          <div className="space-y-1">
            <span className="text-xs text-muted-foreground">Risk Factors:</span>
            <div className="flex flex-wrap gap-1">
              {threatAssessment.metrics.spilloverRisk.riskFactors.map((factor, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {factor}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <Separator />

        {/* Monitoring & Recommendations */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Monitoring & Response
          </h4>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Frequency:</span>
              <div className="flex items-center gap-1 mt-1">
                <Clock className="w-3 h-3" />
                <span className="font-medium capitalize">{threatAssessment.monitoring.frequency}</span>
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Priority:</span>
              <div className="mt-1">
                <Badge variant="outline" className={getRiskLevelColor(threatAssessment.riskLevel)}>
                  {threatAssessment.monitoring.priority.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>

          {threatAssessment.recommendations.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs text-muted-foreground">Key Recommendations:</span>
              <ul className="text-xs space-y-1">
                {threatAssessment.recommendations.slice(0, 3).map((rec, index) => (
                  <li key={index} className="flex items-start gap-1">
                    <span className="text-muted-foreground mt-1">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Validation */}
        {threatAssessment.validatedBy && (
          <>
            <Separator />
            <div className="text-xs text-muted-foreground">
              <div>Validated by: {threatAssessment.validatedBy}</div>
              <div>Last updated: {new Date(threatAssessment.lastUpdated).toLocaleDateString()}</div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
} 