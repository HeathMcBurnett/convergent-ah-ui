'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/layout/navigation'
import { ConvergentLogo } from '@/components/ui/convergent-logo'
import { mockUserTypes } from '@/lib/mock-data'
import { 
  Mail, 
  Lock, 
  User,
  Building,
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle,
  Building2,
  GraduationCap,
  Factory,
  Heart
} from 'lucide-react'
import { toast } from 'sonner'

export default function RegisterPage() {
  const [step, setStep] = useState<'user-type' | 'details'>('user-type')
  const [selectedUserType, setSelectedUserType] = useState<string>('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    organizationName: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const handleUserTypeSelect = (userType: string) => {
    setSelectedUserType(userType)
    setStep('details')
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      setIsLoading(false)
      return
    }

    try {
      // Mock registration call
      const result = await new Promise<{ success: boolean; user?: any; error?: string }>((resolve) => {
        setTimeout(() => {
          if (formData.email === 'existing@example.com') {
            resolve({ success: false, error: 'User already exists' })
          } else {
            resolve({ 
              success: true, 
              user: {
                id: Date.now().toString(),
                email: formData.email,
                name: `${formData.firstName} ${formData.lastName}`,
                role: selectedUserType,
                organization: formData.organizationName,
                subscription: 'trial',
                onboardingCompleted: false
              }
            })
          }
        }, 1500)
      })

      if (result.success) {
        toast.success('Account created successfully!')
        router.push('/onboarding')
      } else {
        setError(result.error || 'Registration failed')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const selectedType = mockUserTypes.find(type => type.id === selectedUserType)

  // Icon mapping for user types
  const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
    Building2,
    GraduationCap,
    Factory,
    Heart
  }

  if (step === 'user-type') {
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
                {/* <span className="text-2xl font-bold text-gray-900">Convergent AH</span> */}
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Join Convergent AH
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Choose your role to get started with personalized pathogen intelligence
              </p>
            </div>

            {/* User Type Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockUserTypes.map((userType) => {
                const IconComponent = iconMap[userType.icon]
                
                return (
                  <Card 
                    key={userType.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-blue-200"
                    onClick={() => handleUserTypeSelect(userType.id)}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          {IconComponent && <IconComponent className="w-6 h-6 text-blue-600" />}
                        </div>
                        <div>
                          <CardTitle className="text-xl">{userType.title}</CardTitle>
                          <CardDescription className="text-sm">
                            {userType.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium text-sm text-gray-700 mb-2">Examples:</h4>
                        <div className="flex flex-wrap gap-1">
                          {userType.examples.slice(0, 3).map((example, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {example}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-sm text-gray-700 mb-2">Key Features:</h4>
                        <ul className="space-y-1">
                          {userType.features.slice(0, 3).map((feature, index) => (
                            <li key={index} className="flex items-center text-xs text-gray-600">
                              <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button className="w-full mt-4" variant="outline">
                        Select {userType.title}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Back to Login */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link 
                  href="/login" 
                  className="text-blue-600 hover:text-blue-500 font-medium"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <ConvergentLogo 
                size={40} 
                className="" 
              />
              <span className="text-2xl font-bold text-gray-900">Convergent AH</span>
            </div>
            
            {selectedType && (
              <div className="mb-4">
                <Badge variant="secondary" className="text-sm flex items-center space-x-1">
                  {(() => {
                    const IconComponent = iconMap[selectedType.icon]
                    return IconComponent ? <IconComponent className="w-4 h-4" /> : null
                  })()}
                  <span>{selectedType.title}</span>
                </Badge>
              </div>
            )}

            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Enter your details to get started
            </p>
          </div>

          {/* Registration Form */}
          <Card>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organizationName">Organization</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="organizationName"
                      type="text"
                      placeholder="Your organization"
                      value={formData.organizationName}
                      onChange={(e) => handleInputChange('organizationName', e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading || !formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword}
                >
                  {isLoading ? 'Creating account...' : 'Create account'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Back to User Type Selection */}
          <div className="text-center space-y-2">
            <button 
              onClick={() => setStep('user-type')}
              className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Change user type
            </button>
            
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link 
                href="/login" 
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 