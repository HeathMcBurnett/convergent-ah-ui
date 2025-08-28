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
  CreditCard,
  CheckCircle,
  AlertTriangle,
  Star,
  TrendingUp,
  Download,
  Upload,
  Calendar,
  DollarSign,
  Users,
  Zap,
  Shield,
  Award,
  Clock,
  BarChart3,
  FileText,
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Copy,
  Eye,
  AlertCircle,
  Crown,
  Sparkles
} from 'lucide-react'
import { mockUserProfile, formatDate } from '@/lib/mock-data'
import { toast } from 'sonner'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'

// Billing-specific interfaces
interface SubscriptionPlan {
  id: string
  name: string
  price: number
  interval: 'month' | 'year'
  features: string[]
  limits: {
    storage: string
    analyses: number
    apiCalls: number
    collaborators: number
  }
  popular?: boolean
  current?: boolean
}

interface PaymentMethod {
  id: string
  type: 'card' | 'bank' | 'paypal'
  last4: string
  brand: string
  expiryMonth: number
  expiryYear: number
  isDefault: boolean
}

interface Invoice {
  id: string
  date: string
  amount: number
  status: 'paid' | 'pending' | 'failed'
  description: string
  downloadUrl: string
}

interface UsageAlert {
  id: string
  type: 'storage' | 'compute' | 'api'
  threshold: number
  enabled: boolean
}

// Mock billing data
const mockSubscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 0,
    interval: 'month',
    features: [
      '1GB Storage',
      '10 Analyses/month',
      'Standard Support',
      'Basic Visualizations',
      'Community Access'
    ],
    limits: {
      storage: '1GB',
      analyses: 10,
      apiCalls: 1000,
      collaborators: 3
    },
    current: false
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 99,
    interval: 'month',
    features: [
      '50GB Storage',
      '500 Analyses/month',
      'Priority Support',
      'Advanced Visualizations',
      'API Access',
      'Collaboration Tools',
      'Export Capabilities'
    ],
    limits: {
      storage: '50GB',
      analyses: 500,
      apiCalls: 50000,
      collaborators: 25
    },
    popular: true,
    current: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 499,
    interval: 'month',
    features: [
      'Unlimited Storage',
      'Unlimited Analyses',
      'Dedicated Support',
      'Custom Integrations',
      'On-premise Deployment',
      'Advanced Security',
      'Custom Branding',
      'SLA Guarantee'
    ],
    limits: {
      storage: 'Unlimited',
      analyses: -1,
      apiCalls: -1,
      collaborators: -1
    }
  }
]

const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'pm_1',
    type: 'card',
    last4: '4242',
    brand: 'Visa',
    expiryMonth: 12,
    expiryYear: 2026,
    isDefault: true
  },
  {
    id: 'pm_2',
    type: 'card',
    last4: '5555',
    brand: 'Mastercard',
    expiryMonth: 8,
    expiryYear: 2025,
    isDefault: false
  }
]

const mockInvoices: Invoice[] = [
  {
    id: 'inv_001',
    date: '2024-12-01T00:00:00Z',
    amount: 99.00,
    status: 'paid',
    description: 'Professional Plan - December 2024',
    downloadUrl: '/invoices/inv_001.pdf'
  },
  {
    id: 'inv_002',
    date: '2024-11-01T00:00:00Z',
    amount: 99.00,
    status: 'paid',
    description: 'Professional Plan - November 2024',
    downloadUrl: '/invoices/inv_002.pdf'
  },
  {
    id: 'inv_003',
    date: '2024-10-01T00:00:00Z',
    amount: 99.00,
    status: 'paid',
    description: 'Professional Plan - October 2024',
    downloadUrl: '/invoices/inv_003.pdf'
  }
]

const mockUsageAlerts: UsageAlert[] = [
  { id: 'alert_1', type: 'storage', threshold: 80, enabled: true },
  { id: 'alert_2', type: 'compute', threshold: 90, enabled: true },
  { id: 'alert_3', type: 'api', threshold: 85, enabled: false }
]

const billingHistoryData = [
  { month: 'Aug 2024', amount: 99, plan: 'Professional' },
  { month: 'Sep 2024', amount: 99, plan: 'Professional' },
  { month: 'Oct 2024', amount: 99, plan: 'Professional' },
  { month: 'Nov 2024', amount: 99, plan: 'Professional' },
  { month: 'Dec 2024', amount: 99, plan: 'Professional' },
  { month: 'Jan 2025', amount: 99, plan: 'Professional' }
]

export default function BillingPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  
  const [currentPlan, setCurrentPlan] = useState<SubscriptionPlan>(mockSubscriptionPlans[1])
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods)
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [usageAlerts, setUsageAlerts] = useState<UsageAlert[]>(mockUsageAlerts)
  const [billingInfo, setBillingInfo] = useState({
    firstName: 'Dr. Sarah',
    lastName: 'Chen',
    organization: 'Stanford University School of Medicine',
    email: 'sarah.chen@stanford.edu',
    country: 'US',
    taxId: ''
  })

  // Authentication check
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  const handlePlanUpgrade = (planId: string) => {
    const plan = mockSubscriptionPlans.find(p => p.id === planId)
    if (plan) {
      setCurrentPlan(plan)
      toast.success(`Upgraded to ${plan.name} plan!`)
    }
  }

  const handleDownloadInvoice = (invoice: Invoice) => {
    toast.success(`Downloading invoice ${invoice.id}`)
  }

  const handleBillingInfoChange = (field: string, value: string) => {
    setBillingInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSaveBillingInfo = () => {
    toast.success('Billing information updated successfully')
  }

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'basic': return <Star className="w-5 h-5" />
      case 'professional': return <Crown className="w-5 h-5" />
      case 'enterprise': return <Sparkles className="w-5 h-5" />
      default: return <Star className="w-5 h-5" />
    }
  }

  const getPlanColor = (planId: string) => {
    switch (planId) {
      case 'basic': return 'bg-gray-100 text-gray-800'
      case 'professional': return 'bg-blue-100 text-blue-800'
      case 'enterprise': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getInvoiceStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getUsagePercentage = (type: string) => {
    const usage = mockUserProfile.usage.currentPeriod
    switch (type) {
      case 'storage': return usage.storage.percentage
      case 'compute': return usage.compute.percentage
      case 'api': return usage.apiCalls.percentage
      default: return 0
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
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Billing & Subscription</h1>
              <p className="text-gray-600 mt-1">Manage your subscription, payments, and usage</p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className={getPlanColor(currentPlan.id)} variant="secondary">
                {getPlanIcon(currentPlan.id)}
                <span className="ml-1">{currentPlan.name} Plan</span>
              </Badge>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Payment Method
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="plans" className="flex items-center">
              <Crown className="w-4 h-4 mr-2" />
              Plans
            </TabsTrigger>
            <TabsTrigger value="payment" className="flex items-center">
              <CreditCard className="w-4 h-4 mr-2" />
              Payment
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              History
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Current Plan Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Current Plan</span>
                    {getPlanIcon(currentPlan.id)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold">{currentPlan.name}</h3>
                    <p className="text-gray-600">
                      ${currentPlan.price}/{currentPlan.interval}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Next billing</span>
                      <span>Jan 15, 2025</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Amount</span>
                      <span>${currentPlan.price}.00</span>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    <Edit className="w-4 h-4 mr-2" />
                    Manage Plan
                  </Button>
                </CardContent>
              </Card>

              {/* Usage Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Usage</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Storage</span>
                      <span>{mockUserProfile.usage.currentPeriod.storage.used} / {mockUserProfile.usage.currentPeriod.storage.limit}</span>
                    </div>
                    <Progress value={mockUserProfile.usage.currentPeriod.storage.percentage} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Analyses</span>
                      <span>247 / 500</span>
                    </div>
                    <Progress value={49} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>API Calls</span>
                      <span>{mockUserProfile.usage.currentPeriod.apiCalls.used.toLocaleString()} / {mockUserProfile.usage.currentPeriod.apiCalls.limit.toLocaleString()}</span>
                    </div>
                    <Progress value={mockUserProfile.usage.currentPeriod.apiCalls.percentage} />
                  </div>
                </CardContent>
              </Card>

              {/* Billing Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle>Usage Alerts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {usageAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getUsagePercentage(alert.type) >= alert.threshold ? (
                          <AlertTriangle className="w-4 h-4 text-orange-500" />
                        ) : (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        <span className="text-sm capitalize">{alert.type}</span>
                        <span className="text-xs text-gray-600">({alert.threshold}%)</span>
                      </div>
                      <Switch checked={alert.enabled} />
                    </div>
                  ))}
                  
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    <Plus className="w-4 h-4 mr-1" />
                    Add Alert
                  </Button>
                </CardContent>
              </Card>

              {/* Billing History Chart */}
              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle>Billing History</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={billingHistoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="amount" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Plans Tab */}
          <TabsContent value="plans" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {mockSubscriptionPlans.map((plan) => (
                <Card key={plan.id} className={`relative ${plan.popular ? 'ring-2 ring-blue-500' : ''} ${plan.current ? 'bg-blue-50' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-blue-500 text-white">Most Popular</Badge>
                    </div>
                  )}
                  {plan.current && (
                    <div className="absolute -top-3 right-4">
                      <Badge className="bg-green-500 text-white">Current Plan</Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center">
                    <CardTitle className="flex items-center justify-center space-x-2">
                      {getPlanIcon(plan.id)}
                      <span>{plan.name}</span>
                    </CardTitle>
                    <CardDescription>
                      <span className="text-3xl font-bold">${plan.price}</span>
                      <span className="text-gray-600">/{plan.interval}</span>
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Storage:</span>
                        <span className="font-medium">{plan.limits.storage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Analyses:</span>
                        <span className="font-medium">
                          {plan.limits.analyses === -1 ? 'Unlimited' : plan.limits.analyses}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>API Calls:</span>
                        <span className="font-medium">
                          {plan.limits.apiCalls === -1 ? 'Unlimited' : plan.limits.apiCalls.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      variant={plan.current ? 'outline' : 'default'}
                      disabled={plan.current}
                      onClick={() => !plan.current && handlePlanUpgrade(plan.id)}
                    >
                      {plan.current ? 'Current Plan' : 
                       plan.price > currentPlan.price ? 'Upgrade' : 
                       plan.price < currentPlan.price ? 'Downgrade' : 'Switch Plan'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Payment Tab */}
          <TabsContent value="payment" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Payment Methods */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Payment Methods</CardTitle>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    Add Card
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-6 bg-blue-100 rounded flex items-center justify-center">
                          <CreditCard className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium">
                            {method.brand} •••• {method.last4}
                          </div>
                          <div className="text-sm text-gray-600">
                            Expires {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {method.isDefault && (
                          <Badge variant="outline" className="text-xs">Default</Badge>
                        )}
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Billing Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Billing Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>First Name</Label>
                      <Input 
                        value={billingInfo.firstName} 
                        onChange={(e) => handleBillingInfoChange('firstName', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Last Name</Label>
                      <Input 
                        value={billingInfo.lastName}
                        onChange={(e) => handleBillingInfoChange('lastName', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label>Organization</Label>
                    <Input 
                      value={billingInfo.organization}
                      onChange={(e) => handleBillingInfoChange('organization', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label>Email</Label>
                    <Input 
                      value={billingInfo.email}
                      onChange={(e) => handleBillingInfoChange('email', e.target.value)}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Country</Label>
                      <Select 
                        value={billingInfo.country} 
                        onValueChange={(value) => handleBillingInfoChange('country', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US">United States</SelectItem>
                          <SelectItem value="CA">Canada</SelectItem>
                          <SelectItem value="UK">United Kingdom</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Tax ID (Optional)</Label>
                      <Input 
                        placeholder="Enter tax ID" 
                        value={billingInfo.taxId}
                        onChange={(e) => handleBillingInfoChange('taxId', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <Button className="w-full" onClick={handleSaveBillingInfo}>
                    Update Billing Information
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Invoice History</CardTitle>
                <CardDescription>
                  Download your invoices and view payment history
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-medium">{invoice.id}</TableCell>
                        <TableCell>{formatDate(invoice.date)}</TableCell>
                        <TableCell>${invoice.amount.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge className={getInvoiceStatusColor(invoice.status)} variant="secondary">
                            {invoice.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{invoice.description}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleDownloadInvoice(invoice)}
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Download
                            </Button>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
} 