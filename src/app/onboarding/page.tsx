'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Navigation } from '@/components/layout/navigation'
import { ConvergentLogo } from '@/components/ui/convergent-logo'
import { 
  mockOnboardingSteps, 
  mockResearchAreas, 
  mockPathogenInterests, 
  mockOrganizationSuggestions 
} from '@/lib/mock-data'
import { 
  ChevronLeft,
  ChevronRight,
  Building,
  Users,
  Globe,
  Shield,
  CheckCircle,
  Sparkles,
  ArrowRight,
  FileText,
  Settings,
  Database
} from 'lucide-react'
import { toast } from 'sonner'

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    organization: {
      name: '',
      type: '',
      department: '',
      country: '',
      size: ''
    },
    research: {
      areas: [] as string[],
      pathogens: [] as string[],
      dataVolume: '',
      collaborationNeeds: false,
      publicationIntent: false
    },
    technical: {
      experience: '',
      dataFormats: [] as string[],
      currentTools: '',
      automationNeeds: false,
      apiIntegration: false
    },
    compliance: {
      dataClassification: '',
      regulations: [] as string[],
      auditRequirements: false,
      retentionPeriod: ''
    }
  })
  const [isLoading, setIsLoading] = useState(false)
  
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  const steps = [
    {
      id: 'organization',
      title: 'Organization Details',
      description: 'Tell us about your institutional affiliation',
      icon: Building
    },
    {
      id: 'research',
      title: 'Research Profile',
      description: 'Areas of focus and pathogen interests',
      icon: FileText
    },
    {
      id: 'technical',
      title: 'Technical Preferences',
      description: 'Tools, formats, and experience level',
      icon: Settings
    },
    {
      id: 'compliance',
      title: 'Compliance & Security',
      description: 'Regulatory requirements and data handling',
      icon: Shield
    }
  ]

  const currentStepData = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      setIsLoading(true)
      try {
        await new Promise(resolve => setTimeout(resolve, 1500))
        toast.success('Welcome to Convergent AH! Your profile is complete.')
        router.push('/dashboard')
      } catch (error) {
        toast.error('Error completing onboarding')
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    router.push('/dashboard')
  }

  const updateFormData = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }))
  }

  const toggleArrayValue = (section: string, field: string, value: string) => {
    const sectionData = formData[section as keyof typeof formData] as any
    const currentArray = sectionData[field] as string[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value]
    
    updateFormData(section, field, newArray)
  }

  const renderOrganizationStep = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="orgName">Organization Name</Label>
          <Input
            id="orgName"
            placeholder="Enter your organization"
            value={formData.organization.name}
            onChange={(e) => updateFormData('organization', 'name', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="orgType">Organization Type</Label>
          <Select
            value={formData.organization.type}
            onValueChange={(value) => updateFormData('organization', 'type', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="government">Government Agency</SelectItem>
              <SelectItem value="academic">Academic Institution</SelectItem>
              <SelectItem value="industry">Industry/Biotech</SelectItem>
              <SelectItem value="healthcare">Healthcare Provider</SelectItem>
              <SelectItem value="nonprofit">Non-profit Organization</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="department">Department/Division</Label>
          <Input
            id="department"
            placeholder="e.g., Virology Lab, R&D Division"
            value={formData.organization.department}
            onChange={(e) => updateFormData('organization', 'department', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Select
            value={formData.organization.country}
            onValueChange={(value) => updateFormData('organization', 'country', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="ca">Canada</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="de">Germany</SelectItem>
              <SelectItem value="fr">France</SelectItem>
              <SelectItem value="jp">Japan</SelectItem>
              <SelectItem value="au">Australia</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="orgSize">Organization Size</Label>
        <Select
          value={formData.organization.size}
          onValueChange={(value) => updateFormData('organization', 'size', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="small">Small (1-50 employees)</SelectItem>
            <SelectItem value="medium">Medium (51-500 employees)</SelectItem>
            <SelectItem value="large">Large (501-5000 employees)</SelectItem>
            <SelectItem value="enterprise">Enterprise (5000+ employees)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">💡 Why we collect this information</h4>
        <p className="text-sm text-blue-700">
          Organization details help us customize your dashboard, ensure compliance requirements, 
          and enable collaboration features with colleagues.
        </p>
      </div>
    </div>
  )

  const renderResearchStep = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label>Primary Research Areas (select all that apply)</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {mockResearchAreas.map((area) => (
            <div key={area.id} className="flex items-center space-x-2">
              <Checkbox
                id={area.id}
                checked={formData.research.areas.includes(area.id)}
                onCheckedChange={() => toggleArrayValue('research', 'areas', area.id)}
              />
              <Label htmlFor={area.id} className="text-sm">{area.name}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <Label>Pathogen Interests (select up to 5)</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {mockPathogenInterests.map((pathogen) => (
            <div key={pathogen.id} className="flex items-center space-x-2">
              <Checkbox
                id={pathogen.id}
                checked={formData.research.pathogens.includes(pathogen.id)}
                onCheckedChange={() => toggleArrayValue('research', 'pathogens', pathogen.id)}
                disabled={formData.research.pathogens.length >= 5 && !formData.research.pathogens.includes(pathogen.id)}
              />
              <Label htmlFor={pathogen.id} className="text-sm">
                {pathogen.name}
                {pathogen.trending && <Badge variant="secondary" className="ml-1 text-xs">Trending</Badge>}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Expected Data Volume</Label>
          <Select
            value={formData.research.dataVolume}
            onValueChange={(value) => updateFormData('research', 'dataVolume', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select volume" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low (&lt; 1GB per month)</SelectItem>
              <SelectItem value="medium">Medium (1-50GB per month)</SelectItem>
              <SelectItem value="high">High (50GB+ per month)</SelectItem>
              <SelectItem value="enterprise">Enterprise (1TB+ per month)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="collaboration"
              checked={formData.research.collaborationNeeds}
              onCheckedChange={(checked) => updateFormData('research', 'collaborationNeeds', checked)}
            />
            <Label htmlFor="collaboration" className="text-sm">Need collaboration features</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="publication"
              checked={formData.research.publicationIntent}
              onCheckedChange={(checked) => updateFormData('research', 'publicationIntent', checked)}
            />
            <Label htmlFor="publication" className="text-sm">Plan to publish results</Label>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTechnicalStep = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Bioinformatics Experience</Label>
        <Select
          value={formData.technical.experience}
          onValueChange={(value) => updateFormData('technical', 'experience', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select experience level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Beginner (Basic understanding)</SelectItem>
            <SelectItem value="intermediate">Intermediate (Some experience)</SelectItem>
            <SelectItem value="advanced">Advanced (Extensive experience)</SelectItem>
            <SelectItem value="expert">Expert (Professional expertise)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <Label>Data Formats You Work With</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['FASTA', 'FASTQ', 'VCF', 'GISAID', 'GenBank', 'CSV/TSV', 'JSON', 'HDF5'].map((format) => (
            <div key={format} className="flex items-center space-x-2">
              <Checkbox
                id={format}
                checked={formData.technical.dataFormats.includes(format)}
                onCheckedChange={() => toggleArrayValue('technical', 'dataFormats', format)}
              />
              <Label htmlFor={format} className="text-sm">{format}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="currentTools">Current Tools & Software</Label>
        <Textarea
          id="currentTools"
          placeholder="e.g., BLAST, IQ-TREE, RAxML, Galaxy, Nextflow..."
          value={formData.technical.currentTools}
          onChange={(e) => updateFormData('technical', 'currentTools', e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="automation"
            checked={formData.technical.automationNeeds}
            onCheckedChange={(checked) => updateFormData('technical', 'automationNeeds', checked)}
          />
          <Label htmlFor="automation" className="text-sm">Need workflow automation</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="api"
            checked={formData.technical.apiIntegration}
            onCheckedChange={(checked) => updateFormData('technical', 'apiIntegration', checked)}
          />
          <Label htmlFor="api" className="text-sm">Need API integration</Label>
        </div>
      </div>
    </div>
  )

  const renderComplianceStep = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Data Classification Level</Label>
        <Select
          value={formData.compliance.dataClassification}
          onValueChange={(value) => updateFormData('compliance', 'dataClassification', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select classification" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="public">Public (No restrictions)</SelectItem>
            <SelectItem value="internal">Internal Use Only</SelectItem>
            <SelectItem value="confidential">Confidential</SelectItem>
            <SelectItem value="restricted">Restricted/Controlled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <Label>Regulatory Requirements (if applicable)</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {['HIPAA', 'GDPR', 'CCPA', 'FISMA', 'FDA CFR 21', 'ISO 27001', 'SOC 2', 'FedRAMP'].map((regulation) => (
            <div key={regulation} className="flex items-center space-x-2">
              <Checkbox
                id={regulation}
                checked={formData.compliance.regulations.includes(regulation)}
                onCheckedChange={() => toggleArrayValue('compliance', 'regulations', regulation)}
              />
              <Label htmlFor={regulation} className="text-sm">{regulation}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Data Retention Period</Label>
        <Select
          value={formData.compliance.retentionPeriod}
          onValueChange={(value) => updateFormData('compliance', 'retentionPeriod', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select retention period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="6months">6 months</SelectItem>
            <SelectItem value="1year">1 year</SelectItem>
            <SelectItem value="3years">3 years</SelectItem>
            <SelectItem value="7years">7 years</SelectItem>
            <SelectItem value="indefinite">Indefinite</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="audit"
          checked={formData.compliance.auditRequirements}
          onCheckedChange={(checked) => updateFormData('compliance', 'auditRequirements', checked)}
        />
        <Label htmlFor="audit" className="text-sm">Require audit trail logging</Label>
      </div>

      <div className="bg-amber-50 p-4 rounded-lg">
        <h4 className="font-medium text-amber-900 mb-2">🔒 Security & Compliance</h4>
        <p className="text-sm text-amber-700">
          Your compliance requirements help us configure appropriate security controls, 
          data handling procedures, and audit capabilities for your organization.
        </p>
      </div>
    </div>
  )

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: return renderOrganizationStep()
      case 1: return renderResearchStep()
      case 2: return renderTechnicalStep()
      case 3: return renderComplianceStep()
      default: return null
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <ConvergentLogo 
                size={40} 
                className="" 
              />
              <span className="text-2xl font-bold text-gray-900">Convergent AH</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Complete Your Profile
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Help us personalize your pathogen intelligence experience
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Step {currentStep + 1} of {steps.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>

          {/* Step Navigation */}
          <div className="flex justify-center">
            <div className="flex space-x-4">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isActive = index === currentStep
                const isCompleted = index < currentStep
                
                return (
                  <div
                    key={step.id}
                    className={`flex flex-col items-center p-3 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-blue-100 text-blue-700' 
                        : isCompleted 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <div className={`p-2 rounded-full ${
                      isActive 
                        ? 'bg-blue-200' 
                        : isCompleted 
                        ? 'bg-green-200' 
                        : 'bg-gray-200'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </div>
                    <span className="text-xs font-medium mt-1">{step.title}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Main Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <currentStepData.icon className="w-5 h-5" />
                <span>{currentStepData.title}</span>
              </CardTitle>
              <CardDescription>{currentStepData.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {renderStepContent()}
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <div className="flex space-x-2">
              {currentStep > 0 && (
                <Button variant="outline" onClick={handlePrevious}>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              )}
              
              <Button variant="ghost" onClick={handleSkip}>
                Skip for now
              </Button>
            </div>

            <Button 
              onClick={handleNext}
              disabled={isLoading}
            >
              {isLoading ? (
                'Completing...'
              ) : currentStep === steps.length - 1 ? (
                <>
                  Complete Setup
                  <Sparkles className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 