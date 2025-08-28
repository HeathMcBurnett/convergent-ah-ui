'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Navigation } from '@/components/layout/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { 
  Upload,
  FileText,
  AlertCircle,
  CheckCircle,
  X,
  Download,
  Database,
  Dna
} from 'lucide-react'
import { toast } from 'sonner'

interface UploadedFile {
  id: string
  file: File
  progress: number
  status: 'uploading' | 'processing' | 'completed' | 'error'
  description?: string
}

const ACCEPTED_FILE_TYPES = [
  '.fasta', '.fa', '.fas',
  '.fastq', '.fq',
  '.csv', '.txt', '.zip'
]

const MAX_FILE_SIZE = 10 * 1024 * 1024 * 1024 // 10GB

export default function UploadPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [dragActive, setDragActive] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return `File size exceeds 10GB limit`
    }

    // Check file type
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!ACCEPTED_FILE_TYPES.includes(fileExtension)) {
      return `File type ${fileExtension} not supported. Accepted types: ${ACCEPTED_FILE_TYPES.join(', ')}`
    }

    return null
  }

  const simulateUpload = async (uploadedFile: UploadedFile) => {
    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 200))
      setUploadedFiles(prev => 
        prev.map(f => 
          f.id === uploadedFile.id 
            ? { ...f, progress }
            : f
        )
      )
    }

    // Simulate processing
    setUploadedFiles(prev => 
      prev.map(f => 
        f.id === uploadedFile.id 
          ? { ...f, status: 'processing' }
          : f
      )
    )

    await new Promise(resolve => setTimeout(resolve, 1500))

    // Complete upload
    setUploadedFiles(prev => 
      prev.map(f => 
        f.id === uploadedFile.id 
          ? { ...f, status: 'completed' }
          : f
      )
    )

    toast.success(`${uploadedFile.file.name} uploaded successfully!`)
  }

  const handleFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files)
    const validFiles: File[] = []
    const errors: string[] = []

    // Validate each file
    fileArray.forEach(file => {
      const error = validateFile(file)
      if (error) {
        errors.push(`${file.name}: ${error}`)
      } else {
        validFiles.push(file)
      }
    })

    // Show errors if any
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error))
    }

    // Process valid files
    if (validFiles.length > 0) {
      setIsUploading(true)
      
      const newUploadedFiles: UploadedFile[] = validFiles.map(file => ({
        id: Date.now().toString() + Math.random(),
        file,
        progress: 0,
        status: 'uploading' as const
      }))

      setUploadedFiles(prev => [...prev, ...newUploadedFiles])

      // Start uploads
      await Promise.all(
        newUploadedFiles.map(uploadedFile => simulateUpload(uploadedFile))
      )

      setIsUploading(false)
    }
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files)
    }
  }

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId))
  }

  const updateFileDescription = (fileId: string, description: string) => {
    setUploadedFiles(prev => 
      prev.map(f => 
        f.id === fileId 
          ? { ...f, description }
          : f
      )
    )
  }

  const startAnalysis = (fileId: string) => {
    toast.success('Analysis started! You can track progress in the dashboard.')
    router.push('/dashboard')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Upload Sequence Data</h1>
          <p className="text-gray-600 mt-2">
            Upload your data for analysis and detection
          </p>
        </div>

        {/* Supported Formats Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="w-5 h-5 mr-2" />
              Supported File Formats
            </CardTitle>
            <CardDescription>
              We support the following data formats
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Dna className="w-4 h-4 text-blue-600" />
                <span className="text-sm">FASTA (.fasta, .fa, .fas)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Dna className="w-4 h-4 text-green-600" />
                <span className="text-sm">FASTQ (.fastq, .fq)</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-yellow-600" />
                <span className="text-sm">CSV (.csv)</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-gray-600" />
                <span className="text-sm">Text (.txt)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Download className="w-4 h-4 text-purple-600" />
                <span className="text-sm">ZIP Archives (.zip)</span>
              </div>
            </div>
            <Alert className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Maximum file size: 10GB per file. For larger datasets, please compress them or contact support.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Upload Area */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Upload Files</CardTitle>
            <CardDescription>
              Drag and drop your files here or click to browse
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">
                {dragActive ? 'Drop files here' : 'Upload sequence data'}
              </p>
              <p className="text-gray-500 mb-4">
                Drag and drop files here, or click to select files
              </p>
              <input
                type="file"
                multiple
                accept={ACCEPTED_FILE_TYPES.join(',')}
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
              />
              <Button asChild disabled={isUploading}>
                <label htmlFor="file-upload" className="cursor-pointer">
                  Select Files
                </label>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Uploaded Files</CardTitle>
              <CardDescription>
                Manage your uploaded files and add descriptions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {uploadedFiles.map((uploadedFile) => (
                <div key={uploadedFile.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{uploadedFile.file.name}</h4>
                        <Badge variant="outline">
                          {uploadedFile.file.name.split('.').pop()?.toUpperCase()}
                        </Badge>
                        <Badge 
                          className={
                            uploadedFile.status === 'completed' ? 'bg-green-100 text-green-800' :
                            uploadedFile.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                            uploadedFile.status === 'uploading' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }
                        >
                          {uploadedFile.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500">
                        Size: {(uploadedFile.file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(uploadedFile.id)}
                      disabled={uploadedFile.status === 'uploading'}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Progress Bar */}
                  {uploadedFile.status === 'uploading' && (
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Uploading...</span>
                        <span>{uploadedFile.progress}%</span>
                      </div>
                      <Progress value={uploadedFile.progress} />
                    </div>
                  )}

                  {uploadedFile.status === 'processing' && (
                    <div className="mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                        <span className="text-sm">Processing file...</span>
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  <div className="mb-3">
                    <Label htmlFor={`description-${uploadedFile.id}`} className="text-sm">
                      Description (optional)
                    </Label>
                    <Textarea
                      id={`description-${uploadedFile.id}`}
                      placeholder="Add a description for this dataset..."
                      value={uploadedFile.description || ''}
                      onChange={(e) => updateFileDescription(uploadedFile.id, e.target.value)}
                      className="mt-1"
                      disabled={uploadedFile.status !== 'completed'}
                    />
                  </div>

                  {/* Actions */}
                  {uploadedFile.status === 'completed' && (
                    <div className="flex space-x-2">
                      <Button 
                        size="sm"
                        onClick={() => startAnalysis(uploadedFile.id)}
                      >
                        Start Analysis
                      </Button>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
} 