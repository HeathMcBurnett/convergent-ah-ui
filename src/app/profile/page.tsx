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
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { 
  User,
  Building2,
  Microscope,
  Shield,
  Settings,
  CreditCard,
  CheckCircle,
  AlertTriangle,
  Award,
  Users,
  Star,
  Globe,
  Phone,
  Mail,
  MapPin,
  Calendar,
  FileText,
  Database,
  Smartphone,
  Laptop,
  Clock,
  BarChart3,
  TrendingUp,
  Download,
  Upload,
  Eye,
  EyeOff,
  Edit,
  Plus,
  X,
  ExternalLink,
  Copy,
  Trash2
} from 'lucide-react'
import { 
  mockUserProfile,
  UserProfile,
  formatDate,
  formatFileSize
} from '@/lib/mock-data'
import { toast } from 'sonner'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

export default function ProfilePage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  
  const [profile, setProfile] = useState<UserProfile>(mockUserProfile)
  const [isEditing, setIsEditing] = useState(false)
  const [editingSection, setEditingSection] = useState<string | null>(null)

  // Authentication check
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  const handleSaveProfile = () => {
    setIsEditing(false)
    setEditingSection(null)
    toast.success('Profile updated successfully')
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditingSection(null)
    // Reset to original data
    setProfile(mockUserProfile)
  }

  const getVerificationBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Verified</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Pending</Badge>
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800"><AlertTriangle className="w-3 h-3 mr-1" />Rejected</Badge>
      default:
        return <Badge variant="outline">Unverified</Badge>
    }
  }

  const getAchievementColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800'
      case 'rare': return 'bg-blue-100 text-blue-800'
      case 'epic': return 'bg-purple-100 text-purple-800'
      case 'legendary': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getComplianceColor = (flag: string) => {
    return 'bg-green-100 text-green-800'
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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {profile.professionalIdentity.firstName} {profile.professionalIdentity.lastName}
                </h1>
                <p className="text-gray-600 mt-1">{profile.professionalIdentity.professionalTitle}</p>
                <div className="flex items-center space-x-4 mt-2">
                  {getVerificationBadge(profile.professionalIdentity.verificationStatus)}
                  <Badge variant="outline">{profile.organization.type}</Badge>
                  <span className="text-sm text-gray-600">
                    Member since {formatDate(profile.memberSince)}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-medium">Profile Completeness</div>
                <div className="text-xs text-gray-600">{profile.profileCompleteness}% complete</div>
              </div>
              <div className="w-16 h-16 relative">
                <svg className="transform -rotate-90 w-16 h-16">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#e5e7eb"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={`${profile.profileCompleteness * 1.76} 176`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-blue-600 pointer-events-none">
                  {profile.profileCompleteness}%
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile" className="flex items-center">
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="research" className="flex items-center">
              <Microscope className="w-4 h-4 mr-2" />
              Research
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger value="subscription" className="flex items-center">
              <CreditCard className="w-4 h-4 mr-2" />
              Usage
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Professional Identity */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Professional Identity
                  </CardTitle>
                  <Button variant="outline" size="sm" onClick={() => setEditingSection('identity')}>
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">First Name</Label>
                      <div className="text-sm text-gray-700">{profile.professionalIdentity.firstName}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Last Name</Label>
                      <div className="text-sm text-gray-700">{profile.professionalIdentity.lastName}</div>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Professional Title</Label>
                    <div className="text-sm text-gray-700">{profile.professionalIdentity.professionalTitle}</div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Credentials</Label>
                    <div className="flex space-x-2 mt-1">
                      {profile.professionalIdentity.credentials.map((credential, index) => (
                        <Badge key={index} variant="outline">{credential}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  {profile.professionalIdentity.orcidId && (
                    <div>
                      <Label className="text-sm font-medium">ORCID ID</Label>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-700">{profile.professionalIdentity.orcidId}</span>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <Label className="text-sm font-medium">Verification Status</Label>
                    <div className="mt-1">{getVerificationBadge(profile.professionalIdentity.verificationStatus)}</div>
                  </div>
                </CardContent>
              </Card>

              {/* Organization */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Building2 className="w-5 h-5 mr-2" />
                    Organization
                  </CardTitle>
                  <Button variant="outline" size="sm" onClick={() => setEditingSection('organization')}>
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Organization</Label>
                    <div className="text-sm text-gray-700">{profile.organization.name}</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Department</Label>
                      <div className="text-sm text-gray-700">{profile.organization.department}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Role</Label>
                      <div className="text-sm text-gray-700">{profile.organization.role}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Country</Label>
                      <div className="text-sm text-gray-700">{profile.organization.country}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Region</Label>
                      <div className="text-sm text-gray-700">{profile.organization.region}</div>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Start Date</Label>
                    <div className="text-sm text-gray-700">{formatDate(profile.organization.startDate)}</div>
                  </div>
                  
                  {profile.organization.website && (
                    <div>
                      <Label className="text-sm font-medium">Website</Label>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-700">{profile.organization.website}</span>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {profile.achievements.map((achievement) => (
                      <div key={achievement.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getAchievementColor(achievement.rarity)}`}>
                          {achievement.icon === 'Award' && <Award className="w-5 h-5" />}
                          {achievement.icon === 'Users' && <Users className="w-5 h-5" />}
                          {achievement.icon === 'Star' && <Star className="w-5 h-5" />}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{achievement.title}</h4>
                          <p className="text-xs text-gray-600">{achievement.description}</p>
                          <div className="flex items-center justify-between mt-1">
                            <Badge className={getAchievementColor(achievement.rarity)} variant="secondary">
                              {achievement.rarity}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {formatDate(achievement.earnedAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Research Tab */}
          <TabsContent value="research" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Research Areas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Primary Research Areas</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.research.primaryAreas.map((area, index) => (
                        <Badge key={index} variant="outline">{area}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Pathogen Interests</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.research.pathogenInterests.map((pathogen, index) => (
                        <Badge key={index} className="bg-blue-100 text-blue-800" variant="secondary">{pathogen}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Preferred Analysis Types</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.research.analysisTypes.map((type, index) => (
                        <Badge key={index} className="bg-green-100 text-green-800" variant="secondary">{type}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Technical Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Bioinformatics Experience</Label>
                    <Badge className="ml-2 bg-purple-100 text-purple-800" variant="secondary">
                      {profile.research.bioinformaticsExperience}
                    </Badge>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Data Volume</Label>
                    <Badge className="ml-2" variant="outline">{profile.research.dataVolume}</Badge>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Current Tools</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.research.currentTools.map((tool, index) => (
                        <Badge key={index} variant="outline">{tool}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Preferred Formats</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.research.preferredFormats.map((format, index) => (
                        <Badge key={index} variant="outline">{format}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Switch checked={profile.research.collaborationNeeds} />
                      <Label className="text-sm">Open to collaboration</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch checked={profile.research.publicationIntent} />
                      <Label className="text-sm">Publication intent</Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-3">Email Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Analysis Complete</Label>
                        <Switch checked={profile.notifications.email.analysisComplete} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Critical Alerts</Label>
                        <Switch checked={profile.notifications.email.criticalAlerts} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Weekly Digest</Label>
                        <Switch checked={profile.notifications.email.weeklyDigest} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Collaboration Invites</Label>
                        <Switch checked={profile.notifications.email.collaborationInvites} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">System Updates</Label>
                        <Switch checked={profile.notifications.email.systemUpdates} />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-medium mb-3">In-App Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Real-time Updates</Label>
                        <Switch checked={profile.notifications.inApp.realTimeUpdates} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Desktop Notifications</Label>
                        <Switch checked={profile.notifications.inApp.desktopNotifications} />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Sound Alerts</Label>
                        <Switch checked={profile.notifications.inApp.soundAlerts} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Privacy & Data</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Data Classification</Label>
                    <Select value={profile.security.dataClassification}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="internal">Internal</SelectItem>
                        <SelectItem value="confidential">Confidential</SelectItem>
                        <SelectItem value="restricted">Restricted</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Compliance Flags</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.security.complianceFlags.map((flag, index) => (
                        <Badge key={index} className={getComplianceColor(flag)} variant="secondary">
                          {flag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">SMS Notifications</Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Switch checked={profile.notifications.sms.criticalAlertsOnly} />
                        <Label className="text-sm">Critical alerts only</Label>
                      </div>
                      {profile.notifications.sms.phoneNumber && (
                        <div className="text-sm text-gray-600">
                          Phone: {profile.notifications.sms.phoneNumber}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Two-Factor Authentication</Label>
                      <p className="text-xs text-gray-600">Add an extra layer of security to your account</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {profile.security.twoFactorEnabled ? (
                        <Badge className="bg-green-100 text-green-800" variant="secondary">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Enabled
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800" variant="secondary">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Disabled
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-medium mb-3">Trusted Devices</h4>
                    <div className="space-y-2">
                      {profile.security.trustedDevices.map((device) => (
                        <div key={device.id} className="flex items-center justify-between p-2 border rounded">
                          <div className="flex items-center space-x-3">
                            {device.name.includes('MacBook') ? (
                              <Laptop className="w-4 h-4 text-gray-500" />
                            ) : (
                              <Smartphone className="w-4 h-4 text-gray-500" />
                            )}
                            <div>
                              <div className="text-sm font-medium">{device.name}</div>
                              <div className="text-xs text-gray-600">
                                {device.location} • {formatDate(device.lastAccessed)}
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Login History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {profile.security.loginHistory.map((login, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div className="flex items-center space-x-3">
                          {login.success ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-red-500" />
                          )}
                          <div>
                            <div className="text-sm font-medium">{login.device}</div>
                            <div className="text-xs text-gray-600">
                              {login.location} • {formatDate(login.timestamp)}
                            </div>
                          </div>
                        </div>
                        <Badge 
                          className={login.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} 
                          variant="secondary"
                        >
                          {login.success ? 'Success' : 'Failed'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Usage/Subscription Tab */}
          <TabsContent value="subscription" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Current Usage</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Storage</span>
                      <span>{profile.usage.currentPeriod.storage.used} / {profile.usage.currentPeriod.storage.limit}</span>
                    </div>
                    <Progress value={profile.usage.currentPeriod.storage.percentage} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Compute Hours</span>
                      <span>{profile.usage.currentPeriod.compute.used} / {profile.usage.currentPeriod.compute.limit}</span>
                    </div>
                    <Progress value={profile.usage.currentPeriod.compute.percentage} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>API Calls</span>
                      <span>{profile.usage.currentPeriod.apiCalls.used.toLocaleString()} / {profile.usage.currentPeriod.apiCalls.limit.toLocaleString()}</span>
                    </div>
                    <Progress value={profile.usage.currentPeriod.apiCalls.percentage} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Collaborators</span>
                      <span>{profile.usage.currentPeriod.collaborators.used} / {profile.usage.currentPeriod.collaborators.limit}</span>
                    </div>
                    <Progress value={(profile.usage.currentPeriod.collaborators.used / profile.usage.currentPeriod.collaborators.limit) * 100} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analysis Types</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {profile.usage.topAnalysisTypes.map((type, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 rounded-full bg-blue-500" />
                          <span className="text-sm">{type.type}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{type.count}</span>
                          <span className="text-xs text-gray-600">({type.percentage}%)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Usage History</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={profile.usage.historical}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="storage" stroke="#3b82f6" name="Storage (GB)" />
                      <Line type="monotone" dataKey="compute" stroke="#ef4444" name="Compute Hours" />
                      <Line type="monotone" dataKey="apiCalls" stroke="#10b981" name="API Calls (K)" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
} 