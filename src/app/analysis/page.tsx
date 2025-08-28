'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Navigation } from '@/components/layout/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  Zap, 
  GitBranch, 
  Search, 
  Shield, 
  MapPin, 
  Play, 
  Pause, 
  Square, 
  Clock, 
  Users, 
  Server, 
  HardDrive, 
  Cpu,
  MemoryStick,
  Eye,
  Download,
  AlertCircle,
  CheckCircle,
  Settings,
  Filter,
  MoreHorizontal,
  RefreshCw,
  Upload,
  Database,
  Box,
  X,
  FileText
} from 'lucide-react'
import { 
  mockAnalysisTemplates, 
  mockEnhancedAnalysisJobs, 
  mockSystemResources, 
  mockDatasets,
  mockDetailedResults,
  AnalysisTemplate,
  EnhancedAnalysisJob,
  AnalysisParameter,
  getStatusColor,
  formatFileSize
} from '@/lib/mock-data'
import { toast } from 'sonner'

export default function AnalysisPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [selectedTemplate, setSelectedTemplate] = useState<AnalysisTemplate | null>(null)
  const [jobParameters, setJobParameters] = useState<Record<string, any>>({})
  const [selectedDataset, setSelectedDataset] = useState<string>('')
  const [jobName, setJobName] = useState<string>('')
  const [activeJobs, setActiveJobs] = useState<EnhancedAnalysisJob[]>(mockEnhancedAnalysisJobs)
  const [systemResources, setSystemResources] = useState(mockSystemResources)
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [showConfigDialog, setShowConfigDialog] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [dragActive, setDragActive] = useState(false)

  // File upload handlers
  const handleFileUpload = (files: FileList | null) => {
    if (!files) return
    
    const validFiles = Array.from(files).filter(file => {
      const validTypes = ['text/plain', 'application/octet-stream', '.fasta', '.fastq', '.fa', '.fq', '.gb', '.gbk']
      const validExtensions = ['.fasta', '.fastq', '.fa', '.fq', '.gb', '.gbk', '.txt']
      const hasValidExtension = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext))
      const isValidSize = file.size <= 100 * 1024 * 1024 // 100MB limit
      
      return (validTypes.includes(file.type) || hasValidExtension) && isValidSize
    })
    
    setUploadedFiles(prev => [...prev, ...validFiles])
    
    if (validFiles.length !== files.length) {
      toast.error(`Some files were rejected. Please ensure files are under 100MB and have valid extensions.`)
    } else {
      toast.success(`${validFiles.length} file(s) uploaded successfully`)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files)
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
    toast.success('File removed')
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  // Icon mapping for templates
  const iconMap = {
    Zap,
    GitBranch,
    Search,
    Shield,
    MapPin
  }

  // Filter templates based on user type and category
  const filteredTemplates = mockAnalysisTemplates.filter(template => {
    const matchesUserType = template.userTypes.includes(user?.role || 'academic')
    const matchesCategory = filterCategory === 'all' || template.category === filterCategory
    return matchesUserType && matchesCategory
  })

  // Authentication check
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  // Simulate real-time updates for running jobs
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveJobs(current => current.map(job => {
        if (job.status === 'running' && job.progress < 100) {
          const newProgress = Math.min(job.progress + Math.random() * 5, 100)
          const isCompleted = newProgress >= 100
          
          return {
            ...job,
            progress: newProgress,
            status: isCompleted ? 'completed' : job.status,
            currentStep: isCompleted ? 'Completed' : job.currentStep,
            estimatedTimeRemaining: isCompleted ? 0 : Math.max((job.estimatedTimeRemaining || 0) - 1, 0),
            lastUpdated: new Date().toISOString(),
            completedAt: isCompleted ? new Date().toISOString() : job.completedAt
          }
        }
        return job
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const handleTemplateSelect = (template: AnalysisTemplate) => {
    setSelectedTemplate(template)
    setJobName(`${template.name} - ${new Date().toLocaleString()}`)
    
    // Initialize parameters with default values
    const defaultParams: Record<string, any> = {}
    template.parameters.forEach(param => {
      defaultParams[param.id] = param.defaultValue
    })
    setJobParameters(defaultParams)
    setShowConfigDialog(true)
  }

  const handleParameterChange = (paramId: string, value: any) => {
    setJobParameters(prev => ({
      ...prev,
      [paramId]: value
    }))
    
    // Clear uploaded files when input method changes away from sequence_upload
    if (paramId === 'input_method' && value !== 'sequence_upload') {
      setUploadedFiles([])
    }
  }

  const handleStartAnalysis = () => {
    if (!selectedTemplate || !selectedDataset || !jobName.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    const newJob: EnhancedAnalysisJob = {
      id: `job_${Date.now()}`,
      templateId: selectedTemplate.id,
      name: jobName,
      datasetId: selectedDataset,
      userId: user?.id || '',
      status: 'queued',
      progress: 0,
      currentStep: 'Initializing',
      totalSteps: selectedTemplate.parameters.length + 2,
      priority: 'normal',
      parameters: jobParameters,
      resourceUsage: { cpu: 0, memory: 0, storage: 0 },
      queuePosition: activeJobs.filter(j => j.status === 'queued').length + 1,
      lastUpdated: new Date().toISOString(),
      logs: [{
        timestamp: new Date().toISOString(),
        level: 'info',
        message: 'Job queued successfully',
        step: 'Queue'
      }],
      notifications: {
        onComplete: true,
        onError: true,
        email: false,
        inApp: true
      }
    }

    setActiveJobs(prev => [newJob, ...prev])
    setShowConfigDialog(false)
    setSelectedTemplate(null)
    setJobParameters({})
    setSelectedDataset('')
    setJobName('')
    
    toast.success('Analysis job started successfully!')
  }

  const renderParameterInput = (param: AnalysisParameter) => {
    const value = jobParameters[param.id]

    switch (param.type) {
      case 'string':
        return (
          <Input
            value={value || ''}
            onChange={(e) => handleParameterChange(param.id, e.target.value)}
            placeholder={param.description}
          />
        )
      
      case 'number':
        return (
          <Input
            type="number"
            value={value || ''}
            onChange={(e) => handleParameterChange(param.id, parseFloat(e.target.value))}
            min={param.min}
            max={param.max}
            placeholder={param.description}
          />
        )
      
      case 'boolean':
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={value || false}
              onCheckedChange={(checked) => handleParameterChange(param.id, checked)}
            />
            <span className="text-sm text-gray-600">{param.description}</span>
          </div>
        )
      
      case 'select':
        return (
          <Select value={value || ''} onValueChange={(val) => handleParameterChange(param.id, val)}>
            <SelectTrigger>
              <SelectValue placeholder={`Select ${param.name}`} />
            </SelectTrigger>
            <SelectContent>
              {param.options?.map(option => (
                <SelectItem key={option} value={option}>
                  {option.replace('_', ' ').toUpperCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )
      
      case 'multiselect':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto border rounded-lg p-3 bg-gray-50">
              {param.options?.map(option => (
                <div key={option} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${param.id}-${option}`}
                    checked={(value || []).includes(option)}
                    onCheckedChange={(checked) => {
                      const currentValue = value || []
                      if (checked) {
                        handleParameterChange(param.id, [...currentValue, option])
                      } else {
                        handleParameterChange(param.id, currentValue.filter((v: string) => v !== option))
                      }
                    }}
                  />
                  <Label 
                    htmlFor={`${param.id}-${option}`}
                    className="text-sm cursor-pointer"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </div>
            {(value || []).length > 0 && (
              <div className="text-xs text-blue-600">
                Selected: {(value || []).join(', ')}
              </div>
            )}
          </div>
        )
      
      default:
        return (
          <Input
            value={value || ''}
            onChange={(e) => handleParameterChange(param.id, e.target.value)}
            placeholder={param.description}
          />
        )
    }
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'standard': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-gray-100 text-gray-800'
      case 'normal': return 'bg-blue-100 text-blue-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'urgent': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analysis Hub</h1>
          <p className="text-gray-600 mt-2">Run advanced sequence analysis workflows</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      <Tabs defaultValue="workflows" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="workflows">Analysis Workflows</TabsTrigger>
          <TabsTrigger value="jobs">Active Jobs</TabsTrigger>
          <TabsTrigger value="queue">Job Queue</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        {/* Analysis Workflows Tab */}
        <TabsContent value="workflows" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Available Workflows</h2>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="identification">Identification</SelectItem>
                  <SelectItem value="phylogenetics">Phylogenetics</SelectItem>
                  <SelectItem value="variants">Variants</SelectItem>
                  <SelectItem value="resistance">Resistance</SelectItem>
                  <SelectItem value="surveillance">Surveillance</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => {
              const IconComponent = iconMap[template.icon as keyof typeof iconMap]
              
              return (
                <Card key={template.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          {IconComponent && <IconComponent className="w-6 h-6 text-blue-600" />}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getComplexityColor(template.complexity)} variant="secondary">
                              {template.complexity}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {template.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {template.description}
                    </CardDescription>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-2" />
                        {template.estimatedTime}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Server className="w-4 h-4 mr-2" />
                        {template.resourceRequirements.cpu} CPU, {template.resourceRequirements.memory}
                      </div>
                    </div>
                    <Button 
                      onClick={() => handleTemplateSelect(template)}
                      className="w-full"
                      disabled={!template.defaultEnabled}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Analysis
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* Active Jobs Tab */}
        <TabsContent value="jobs" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Running Jobs ({activeJobs.filter(j => j.status === 'running').length})</h2>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {activeJobs.filter(job => job.status === 'running').map((job) => (
              <Card key={job.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Play className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{job.name}</CardTitle>
                        <CardDescription>
                          {job.currentStep} • Step {Math.ceil(job.progress / (100 / job.totalSteps))} of {job.totalSteps}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getPriorityColor(job.priority)} variant="secondary">
                        {job.priority}
                      </Badge>
                      <Badge className={getStatusColor(job.status)} variant="secondary">
                        {job.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress: {Math.round(job.progress)}%</span>
                        <span>{job.estimatedTimeRemaining ? `${job.estimatedTimeRemaining} min remaining` : 'Calculating...'}</span>
                      </div>
                      <Progress value={job.progress} className="w-full" />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Cpu className="w-4 h-4 text-gray-500" />
                        <span>CPU: {job.resourceUsage.cpu}%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MemoryStick className="w-4 h-4 text-gray-500" />
                        <span>Memory: {job.resourceUsage.memory}%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <HardDrive className="w-4 h-4 text-gray-500" />
                        <span>Storage: {job.resourceUsage.storage}%</span>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" size="sm">
                        <Pause className="w-4 h-4 mr-1" />
                        Pause
                      </Button>
                      <Button variant="destructive" size="sm">
                        <Square className="w-4 h-4 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Job Queue Tab */}
        <TabsContent value="queue" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Job Queue</h2>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>Queued: {activeJobs.filter(j => j.status === 'queued').length}</span>
              <span>Completed: {activeJobs.filter(j => j.status === 'completed').length}</span>
              <span>Failed: {activeJobs.filter(j => j.status === 'failed').length}</span>
            </div>
          </div>

          <div className="space-y-4">
            {activeJobs.map((job) => (
              <Card key={job.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${
                        job.status === 'completed' ? 'bg-green-500' :
                        job.status === 'running' ? 'bg-blue-500' :
                        job.status === 'failed' ? 'bg-red-500' :
                        'bg-yellow-500'
                      }`} />
                      <div>
                        <h3 className="font-medium">{job.name}</h3>
                        <p className="text-sm text-gray-600">
                          {job.status === 'queued' ? `Position ${job.queuePosition} in queue` : job.currentStep}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge className={getStatusColor(job.status)} variant="secondary">
                        {job.status}
                      </Badge>
                      {job.status === 'completed' && job.results && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            // Find corresponding result by job ID
                            const resultId = mockDetailedResults.find(r => r.jobId === job.id)?.id
                            if (resultId) {
                              router.push(`/results/${resultId}`)
                            }
                          }}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Results
                        </Button>
                      )}
                    </div>
                  </div>
                  {job.progress > 0 && (
                    <div className="mt-3">
                      <Progress value={job.progress} className="w-full" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <h2 className="text-xl font-semibold">System Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Cpu className="w-4 h-4 mr-2" />
                  CPU Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {systemResources.cpu.used}/{systemResources.cpu.available}
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  {systemResources.cpu.queued} queued cores
                </p>
                <Progress 
                  value={(systemResources.cpu.used / systemResources.cpu.available) * 100} 
                  className="mt-3" 
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center">
                  <MemoryStick className="w-4 h-4 mr-2" />
                  Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {systemResources.memory.used}/{systemResources.memory.available}
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  {systemResources.memory.percentage}% utilized
                </p>
                <Progress value={systemResources.memory.percentage} className="mt-3" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center">
                  <HardDrive className="w-4 h-4 mr-2" />
                  Storage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {systemResources.storage.used}/{systemResources.storage.available}
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  {systemResources.storage.percentage}% full
                </p>
                <Progress value={systemResources.storage.percentage} className="mt-3" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  Jobs Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemResources.completedToday}</div>
                <p className="text-xs text-gray-600 mt-1">
                  {systemResources.activeJobs} active, {systemResources.queuedJobs} queued
                </p>
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Active</span>
                    <span>{systemResources.activeJobs}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Queued</span>
                    <span>{systemResources.queuedJobs}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Analysis Configuration Dialog */}
      <Dialog open={showConfigDialog} onOpenChange={setShowConfigDialog}>
        <DialogContent 
          className="max-w-[824px] max-h-[90vh] overflow-y-auto w-[95vw] sm:max-w-[824px]" 
          style={{ 
            width: '95vw', 
            maxWidth: '824px',
            '--radix-dialog-content-width': '95vw',
            '--radix-dialog-content-max-width': '1224px'
          } as React.CSSProperties}
        >
          <div className="space-y-6">
            <DialogHeader>
              <DialogTitle>Configure {selectedTemplate?.name}</DialogTitle>
              <DialogDescription>
                {selectedTemplate?.description}
              </DialogDescription>
            </DialogHeader>
              {/* Job Name */}
              <div className="space-y-2">
                <Label htmlFor="job-name">Job Name</Label>
                <Input
                  id="job-name"
                  value={jobName}
                  onChange={(e) => setJobName(e.target.value)}
                  placeholder="Enter a name for this analysis job"
                />
              </div>

              {/* Dataset Selection */}
              <div className="space-y-2">
                <Label htmlFor="dataset">Dataset</Label>
                <Select value={selectedDataset} onValueChange={setSelectedDataset}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select dataset to analyze" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDatasets.filter(ds => ds.status === 'completed').map(dataset => (
                      <SelectItem key={dataset.id} value={dataset.id}>
                        {dataset.filename} ({formatFileSize(dataset.sizeBytes)})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Basic Parameters */}
              <div className="space-y-5">
                <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Basic Parameters</h3>
                {selectedTemplate?.parameters.slice(0, 5).map((param) => (
                  <div key={param.id}>
                    <div className="space-y-3">
                      <Label htmlFor={param.id} className="text-sm font-medium flex items-center gap-1">
                        {param.name} 
                        {param.required && <span className="text-red-500">*</span>}
                      </Label>
                      {renderParameterInput(param)}
                      <p className="text-xs text-gray-500">{param.description}</p>
                    </div>
                    
                    {/* Show upload interface right after Input Method parameter */}
                    {param.id === 'input_method' && jobParameters['input_method'] === 'sequence_upload' && (
                      <div className="mt-5 space-y-3 bg-gray-50 p-4 rounded-lg border">
                        <Label className="text-sm font-medium">Upload Sequence Files</Label>
                        
                        {/* File Upload Area */}
                        <div 
                          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors bg-white ${
                            dragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                          }`}
                          onDragEnter={handleDrag}
                          onDragLeave={handleDrag}
                          onDragOver={handleDrag}
                          onDrop={handleDrop}
                        >
                          <div className="space-y-2">
                            <Upload className={`w-8 h-8 mx-auto ${dragActive ? 'text-blue-500' : 'text-gray-400'}`} />
                            <div>
                              <input
                                type="file"
                                id="file-upload"
                                multiple
                                accept=".fasta,.fastq,.fa,.fq,.gb,.gbk,.txt"
                                onChange={(e) => handleFileUpload(e.target.files)}
                                className="hidden"
                              />
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => document.getElementById('file-upload')?.click()}
                              >
                                Choose Files
                              </Button>
                              <p className="text-xs text-gray-500 mt-1">
                                or drag and drop files here
                              </p>
                            </div>
                            <p className="text-xs text-gray-400">
                              Supported: FASTA, FASTQ, GenBank (max 100MB)
                            </p>
                          </div>
                        </div>
                        
                        {/* Uploaded Files List */}
                        {uploadedFiles.length > 0 && (
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">Uploaded Files ({uploadedFiles.length})</Label>
                            <div className="space-y-2 max-h-32 overflow-y-auto">
                              {uploadedFiles.map((file, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                                  <div className="flex items-center space-x-2 flex-1 min-w-0">
                                    <FileText className="w-4 h-4 text-gray-500 flex-shrink-0" />
                                    <div className="min-w-0 flex-1">
                                      <p className="text-sm font-medium truncate">{file.name}</p>
                                      <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                                    </div>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeFile(index)}
                                    className="flex-shrink-0 h-8 w-8 p-0"
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div className="space-y-2">
                          <Label htmlFor="sequence-format" className="text-sm">Sequence Format</Label>
                          <Select defaultValue="fasta">
                            <SelectTrigger className="bg-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="fasta">FASTA</SelectItem>
                              <SelectItem value="fastq">FASTQ</SelectItem>
                              <SelectItem value="genbank">GenBank</SelectItem>
                              <SelectItem value="auto">Auto-detect</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>



              {/* Advanced Parameters */}
              {selectedTemplate && selectedTemplate.parameters.length > 5 && (
                <>
                  <Separator className="my-6" />
                  <div className="space-y-5">
                    <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Advanced Parameters</h3>
                    {selectedTemplate.parameters.slice(5).map((param) => (
                      <div key={param.id} className="space-y-3">
                        <Label htmlFor={param.id} className="text-sm font-medium flex items-center gap-1">
                          {param.name} 
                          {param.required && <span className="text-red-500">*</span>}
                        </Label>
                        {renderParameterInput(param)}
                        <p className="text-xs text-gray-500">{param.description}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Resource Requirements & Analysis Options */}
              <div className="space-y-5">
                <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Resource Requirements</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex justify-between text-sm">
                      <span>CPU:</span>
                      <span>{selectedTemplate?.resourceRequirements.cpu} cores</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Memory:</span>
                      <span>{selectedTemplate?.resourceRequirements.memory}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Storage:</span>
                      <span>{selectedTemplate?.resourceRequirements.storage}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Estimated Time:</span>
                      <span>{selectedTemplate?.estimatedTime}</span>
                    </div>
                  </div>
                  
                  {/* Advanced Options for Phylogenetic Analysis */}
                  {selectedTemplate?.id === 'template_phylogeny_enhanced' && (
                    <>
                      <Separator className="my-3" />
                      <div className="space-y-3">
                        <h4 className="text-sm font-medium">Analysis Options</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-xs">Priority Level</Label>
                            <Select defaultValue="normal">
                              <SelectTrigger className="h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="normal">Normal</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                                <SelectItem value="urgent">Urgent</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs">Queue Position</Label>
                            <div className="text-sm text-gray-600 bg-white p-2 rounded border">
                              Position: 3 of 12
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="email-notifications" defaultChecked />
                            <Label htmlFor="email-notifications" className="text-xs">
                              Email notifications on completion
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="realtime-updates" defaultChecked />
                            <Label htmlFor="realtime-updates" className="text-xs">
                              Real-time progress updates
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="auto-insights" defaultChecked />
                            <Label htmlFor="auto-insights" className="text-xs">
                              Generate automated insights
                            </Label>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

            <DialogFooter className="mt-6 pt-4 border-t">
            <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3">
              {/* Additional buttons for advanced templates */}
              {selectedTemplate?.id === 'template_phylogeny_enhanced' && (
                <div className="flex items-center gap-2 order-2 sm:order-1">
                  <Button variant="ghost" size="sm" className="text-xs">
                    <Settings className="w-3 h-3 mr-1" />
                    Save Template
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    <RefreshCw className="w-3 h-3 mr-1" />
                    Load Preset
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Validate
                  </Button>
                </div>
              )}
              
              <div className="flex items-center gap-3 order-1 sm:order-2">
                <Button variant="outline" onClick={() => setShowConfigDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleStartAnalysis} className="min-w-[120px]">
                  Start Analysis
                </Button>
              </div>
            </div>
          </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  )
} 