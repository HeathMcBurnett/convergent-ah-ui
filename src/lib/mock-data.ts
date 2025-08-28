// Mock data for Convergent AH platform

export interface User {
  id: string
  email: string
  name: string
  role: 'government' | 'academic' | 'industry' | 'healthcare'
  organization: string
  subscription: 'trial' | 'basic' | 'professional' | 'enterprise'
  createdAt: string
  onboardingCompleted?: boolean
  onboardingStep?: string | null
  onboardingData?: any
}

export interface Dataset {
  id: string
  filename: string
  fileType: 'FASTA' | 'FASTQ' | 'CSV' | 'TXT' | 'ZIP'
  sizeBytes: number
  userId: string
  uploadedAt: string
  status: 'uploaded' | 'processing' | 'completed' | 'error'
  description?: string
}

export interface AnalysisJob {
  id: string
  datasetId: string
  jobType: 'pathogen_detection' | 'phylogenetic_analysis' | 'variant_calling' | 'quality_control'
  status: 'pending' | 'running' | 'completed' | 'failed'
  progress: number
  startedAt?: string
  completedAt?: string
  userId: string
  results?: AnalysisResult[]
}

export interface AnalysisResult {
  id: string
  jobId: string
  pathogenName: string
  confidence: number
  coverage: number
  taxonomyId: string
  sequenceLength: number
  matches: number
  description: string
}

// Protein Structure Analysis Interfaces
export interface SecondaryStructureElement {
  type: 'alpha-helix' | 'beta-sheet' | 'turn' | 'coil'
  startPosition: number
  endPosition: number
  confidence: number
  length?: number
  antiparallel?: boolean
  flexibility?: number
  disorder?: number
}

export interface BindingSite {
  id: string
  residues: number[]
  siteType: 'active_site' | 'allosteric' | 'protein_binding' | 'dna_binding'
  confidence: number
  druggability: number
  description: string
}

export interface FunctionalDomain {
  name: string
  startPosition: number
  endPosition: number
  function: string
  confidence: number
  conservationScore: number
  drugTargetPotential: number
}

export interface ProteinStructureResult {
  id: string
  proteinName: string
  sequence: string
  sequenceLength: number
  globalConfidence: number
  predictionMethod: string
  processingTime: number
  
  secondaryStructure: {
    elements: SecondaryStructureElement[]
    helixContent: number
    sheetContent: number
    turnContent: number
    coilContent: number
    overallStability: number
    structureSequence: string
  }
  
  drugTargetAnalysis: {
    druggabilityScore: number
    therapeuticPotential: 'high' | 'medium' | 'low'
    noveltyScore: number
    targetClass: string
    diseases: string[]
  }
  
  bindingSites: Array<{
    id: string
    name: string
    residues: number[]
    siteType: string
    confidence: number
    druggability: number
    description: string
  }>
  
  functionalDomains: Array<{
    name: string
    startPosition: number
    endPosition: number
    function: string
    confidence: number
    conservationScore: number
    drugTargetPotential: number
  }>
  
  structureAnalysis: {
    domains: Array<{
      name: string
      start: number
      end: number
      confidence: number
      function: string
    }>
    bindingSites: Array<{
      name: string
      residues: number[]
      ligand: string
      affinity: number
    }>
    drugTargets: Array<{
      name: string
      druggability: number
      bindingPocket: {
        residues: number[]
        volume: number
        hydrophobicity: number
      }
    }>
  }
  
  structuralFeatures: {
    disulfideBonds: Array<{
      cys1: number
      cys2: number
      confidence: number
    }>
    hydrophobicRegions: Array<{
      start: number
      end: number
      score: number
    }>
    flexibleRegions: Array<{
      start: number
      end: number
      mobility: number
    }>
  }
  
  qualityMetrics: {
    ramachandranFavored: number
    clashScore: number
    molprobityScore: number
    modelConfidence: number
    geometryScore: number
    physicsScore: number
  }
  
  // Add threat assessment
  threatAssessment: ThreatAssessment
}

export interface PathogenData {
  date: string
  detected: number
  predicted: number
  species: string
}

// Analysis Workflow Templates
export interface AnalysisTemplate {
  id: string
  name: string
  description: string
  category: 'identification' | 'phylogenetics' | 'variants' | 'resistance' | 'surveillance' | 'custom'
  icon: string
  estimatedTime: string
  complexity: 'beginner' | 'intermediate' | 'advanced'
  userTypes: Array<'government' | 'academic' | 'industry' | 'healthcare'>
  parameters: AnalysisParameter[]
  defaultEnabled: boolean
  resourceRequirements: {
    cpu: number
    memory: string
    storage: string
  }
}

export interface AnalysisParameter {
  id: string
  name: string
  description: string
  type: 'string' | 'number' | 'boolean' | 'select' | 'multiselect' | 'file'
  required: boolean
  defaultValue?: any
  options?: string[]
  min?: number
  max?: number
  validation?: string
}

// Enhanced Analysis Job with real-time tracking
export interface EnhancedAnalysisJob {
  id: string
  templateId: string
  name: string
  datasetId: string
  userId: string
  status: 'queued' | 'initializing' | 'running' | 'processing' | 'finalizing' | 'completed' | 'failed' | 'cancelled'
  progress: number
  currentStep: string
  totalSteps: number
  priority: 'low' | 'normal' | 'high' | 'urgent'
  parameters: Record<string, any>
  resourceUsage: {
    cpu: number
    memory: number
    storage: number
  }
  estimatedTimeRemaining?: number
  queuePosition?: number
  startedAt?: string
  completedAt?: string
  lastUpdated: string
  logs: AnalysisLog[]
  results?: AnalysisJobResult
  notifications: {
    onComplete: boolean
    onError: boolean
    email: boolean
    inApp: boolean
  }
}

export interface AnalysisLog {
  timestamp: string
  level: 'info' | 'warning' | 'error' | 'debug'
  message: string
  step?: string
}

export interface AnalysisJobResult {
  summary: {
    pathogensDetected: number
    confidence: number
    totalSequences: number
    processedSequences: number
  }
  files: {
    name: string
    type: 'report' | 'data' | 'visualization' | 'raw'
    size: number
    url: string
  }[]
  visualizations: {
    type: 'phylogeny' | 'coverage' | 'variants' | 'timeline'
    data: any
  }[]
}

// Resource monitoring
export interface SystemResources {
  cpu: {
    used: number
    available: number
    queued: number
  }
  memory: {
    used: string
    available: string
    percentage: number
  }
  storage: {
    used: string
    available: string
    percentage: number
  }
  activeJobs: number
  queuedJobs: number
  completedToday: number
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user_1',
    email: 'john.deveroe@cdc.gov',
    name: 'Dr. John Deveroe',
    role: 'government',
    organization: 'Centers for Disease Control and Prevention',
    subscription: 'enterprise',
    createdAt: '2024-01-15T08:00:00Z'
  },
  {
    id: 'user_2',
    email: 'sarah.chen@stanford.edu',
    name: 'Dr. Sarah Chen',
    role: 'academic',
    organization: 'Stanford University School of Medicine',
    subscription: 'professional',
    createdAt: '2024-02-01T10:30:00Z'
  },
  {
    id: 'user_3',
    email: 'mike.rodriguez@pfizer.com',
    name: 'Mike Rodriguez',
    role: 'industry',
    organization: 'Pfizer Global R&D',
    subscription: 'enterprise',
    createdAt: '2024-01-20T14:15:00Z'
  }
]

// Mock Datasets
export const mockDatasets: Dataset[] = [
  {
    id: 'ds_001',
    filename: 'influenza_samples_2024.fastq',
    fileType: 'FASTQ',
    sizeBytes: 2847593472, // ~2.7GB
    userId: 'user_1',
    uploadedAt: '2024-12-15T10:30:00Z',
    status: 'completed',
    description: 'Influenza A H5N1 samples from poultry surveillance'
  },
  {
    id: 'ds_002',
    filename: 'covid_variants.fasta',
    fileType: 'FASTA',
    sizeBytes: 156789344, // ~150MB
    userId: 'user_1',
    uploadedAt: '2024-12-14T16:45:00Z',
    status: 'processing',
    description: 'SARS-CoV-2 variant sequences from clinical samples'
  },
  {
    id: 'ds_003',
    filename: 'metadata_batch_001.csv',
    fileType: 'CSV',
    sizeBytes: 2456789, // ~2.5MB
    userId: 'user_1',
    uploadedAt: '2024-12-14T09:20:00Z',
    status: 'completed',
    description: 'Sample metadata for phylogenetic analysis'
  },
  {
    id: 'ds_004',
    filename: 'zoonotic_surveillance.zip',
    fileType: 'ZIP',
    sizeBytes: 8934567890, // ~8.3GB
    userId: 'user_1',
    uploadedAt: '2024-12-13T14:00:00Z',
    status: 'uploaded',
    description: 'Multi-species pathogen surveillance data'
  },
  {
    id: 'ds_005',
    filename: 'mpox_sequences_2024.fasta',
    fileType: 'FASTA',
    sizeBytes: 89345678, // ~85MB
    userId: 'user_1',
    uploadedAt: '2024-12-12T13:22:00Z',
    status: 'completed',
    description: 'Monkeypox virus sequences from outbreak investigation'
  },
  {
    id: 'ds_006',
    filename: 'respiratory_panel_q4.fastq',
    fileType: 'FASTQ',
    sizeBytes: 1234567890, // ~1.15GB
    userId: 'user_1',
    uploadedAt: '2024-12-11T08:15:00Z',
    status: 'completed',
    description: 'Multi-pathogen respiratory panel from clinical samples'
  },
  {
    id: 'ds_007',
    filename: 'avian_flu_surveillance.zip',
    fileType: 'ZIP',
    sizeBytes: 456789123, // ~435MB
    userId: 'user_1',
    uploadedAt: '2024-12-10T11:45:00Z',
    status: 'completed',
    description: 'Avian influenza samples from wild bird monitoring'
  },
  {
    id: 'ds_008',
    filename: 'enterovirus_d68.fasta',
    fileType: 'FASTA',
    sizeBytes: 23456789, // ~22MB
    userId: 'user_1',
    uploadedAt: '2024-12-09T14:30:00Z',
    status: 'completed',
    description: 'Enterovirus D68 sequences from pediatric respiratory cases'
  },
  {
    id: 'ds_009',
    filename: 'wastewater_monitoring_nov.csv',
    fileType: 'CSV',
    sizeBytes: 5678901, // ~5.4MB
    userId: 'user_1',
    uploadedAt: '2024-12-08T16:20:00Z',
    status: 'completed',
    description: 'Wastewater surveillance data for November 2024'
  },
  {
    id: 'ds_010',
    filename: 'norovirus_outbreak.fastq',
    fileType: 'FASTQ',
    sizeBytes: 345678901, // ~330MB
    userId: 'user_1',
    uploadedAt: '2024-12-07T10:05:00Z',
    status: 'completed',
    description: 'Norovirus sequences from healthcare facility outbreak'
  },
  {
    id: 'ds_011',
    filename: 'rsv_pediatric_2024.fasta',
    fileType: 'FASTA',
    sizeBytes: 78901234, // ~75MB
    userId: 'user_1',
    uploadedAt: '2024-12-06T12:40:00Z',
    status: 'processing',
    description: 'Respiratory syncytial virus samples from pediatric ward'
  },
  {
    id: 'ds_012',
    filename: 'antimicrobial_resistance.txt',
    fileType: 'TXT',
    sizeBytes: 1234567, // ~1.2MB
    userId: 'user_1',
    uploadedAt: '2024-12-05T09:30:00Z',
    status: 'error',
    description: 'AMR gene analysis results from clinical isolates'
  }
]

// Mock Analysis Jobs
export const mockAnalysisJobs: AnalysisJob[] = [
  {
    id: 'job_001',
    datasetId: 'ds_001',
    jobType: 'pathogen_detection',
    status: 'completed',
    progress: 100,
    startedAt: '2024-12-15T10:35:00Z',
    completedAt: '2024-12-15T12:47:00Z',
    userId: 'user_1',
    results: [
      {
        id: 'result_001',
        jobId: 'job_001',
        pathogenName: 'Influenza A virus (H5N1)',
        confidence: 0.94,
        coverage: 0.87,
        taxonomyId: 'NCBITaxon:11320',
        sequenceLength: 13588,
        matches: 1247,
        description: 'High-confidence detection of H5N1 influenza virus'
      }
    ]
  },
  {
    id: 'job_002',
    datasetId: 'ds_002',
    jobType: 'variant_calling',
    status: 'running',
    progress: 67,
    startedAt: '2024-12-14T16:50:00Z',
    userId: 'user_1'
  },
  {
    id: 'job_003',
    datasetId: 'ds_003',
    jobType: 'quality_control',
    status: 'completed',
    progress: 100,
    startedAt: '2024-12-14T09:25:00Z',
    completedAt: '2024-12-14T09:42:00Z',
    userId: 'user_1'
  },
  {
    id: 'job_004',
    datasetId: 'ds_004',
    jobType: 'pathogen_detection',
    status: 'pending',
    progress: 0,
    userId: 'user_1'
  },
  {
    id: 'job_005',
    datasetId: 'ds_005',
    jobType: 'pathogen_detection',
    status: 'completed',
    progress: 100,
    startedAt: '2024-12-12T13:25:00Z',
    completedAt: '2024-12-12T14:10:00Z',
    userId: 'user_1'
  },
  {
    id: 'job_006',
    datasetId: 'ds_006',
    jobType: 'phylogenetic_analysis',
    status: 'completed',
    progress: 100,
    startedAt: '2024-12-11T08:20:00Z',
    completedAt: '2024-12-11T11:45:00Z',
    userId: 'user_1'
  },
  {
    id: 'job_007',
    datasetId: 'ds_011',
    jobType: 'variant_calling',
    status: 'running',
    progress: 43,
    startedAt: '2024-12-06T12:45:00Z',
    userId: 'user_1'
  }
]

// Mock Analysis Results
export const mockAnalysisResults: AnalysisResult[] = [
  {
    id: 'result_001',
    jobId: 'job_001',
    pathogenName: 'Influenza A virus (H5N1)',
    confidence: 0.94,
    coverage: 0.87,
    taxonomyId: 'NCBITaxon:11320',
    sequenceLength: 13588,
    matches: 1247,
    description: 'High-confidence detection of H5N1 influenza virus with pandemic potential'
  },
  {
    id: 'result_002',
    jobId: 'job_001',
    pathogenName: 'Avian paramyxovirus 1',
    confidence: 0.78,
    coverage: 0.65,
    taxonomyId: 'NCBITaxon:11176',
    sequenceLength: 15186,
    matches: 892,
    description: 'Newcastle disease virus detected in poultry samples'
  },
  {
    id: 'result_003',
    jobId: 'job_003',
    pathogenName: 'SARS-CoV-2',
    confidence: 0.99,
    coverage: 0.96,
    taxonomyId: 'NCBITaxon:2697049',
    sequenceLength: 29903,
    matches: 2847,
    description: 'SARS-CoV-2 Omicron variant BA.5 lineage'
  },
  {
    id: 'result_004',
    jobId: 'job_003',
    pathogenName: 'Human rhinovirus A',
    confidence: 0.82,
    coverage: 0.71,
    taxonomyId: 'NCBITaxon:147711',
    sequenceLength: 7128,
    matches: 534,
    description: 'Common cold virus co-infection detected'
  }
]

// Mock Pathogen Trend Data
export const mockPathogenTrends: PathogenData[] = [
  { date: '2024-01', detected: 45, predicted: 52, species: 'Influenza A' },
  { date: '2024-02', detected: 38, predicted: 41, species: 'Influenza A' },
  { date: '2024-03', detected: 29, predicted: 33, species: 'Influenza A' },
  { date: '2024-04', detected: 22, predicted: 25, species: 'Influenza A' },
  { date: '2024-05', detected: 18, predicted: 20, species: 'Influenza A' },
  { date: '2024-06', detected: 15, predicted: 17, species: 'Influenza A' },
  { date: '2024-07', detected: 19, predicted: 22, species: 'Influenza A' },
  { date: '2024-08', detected: 31, predicted: 35, species: 'Influenza A' },
  { date: '2024-09', detected: 42, predicted: 48, species: 'Influenza A' },
  { date: '2024-10', detected: 56, predicted: 62, species: 'Influenza A' },
  { date: '2024-11', detected: 73, predicted: 78, species: 'Influenza A' },
  { date: '2024-12', detected: 89, predicted: 94, species: 'Influenza A' }
]

// Mock Dashboard Statistics
export const mockDashboardStats = {
  totalUploads: 1247,
  activeAnalyses: 23,
  completedJobs: 892,
  dataProcessed: '45.7 TB',
  pathogensDetected: 156,
  alertsGenerated: 8,
  uploadsTrend: '+12.3%',
  analysesTrend: '+8.7%',
  completionRate: 94.2,
  avgProcessingTime: '2.4 hours'
}

// Mock Pricing Plans
export const mockPricingPlans = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: 49,
    interval: 'month',
    yearlyPrice: 39,
    features: [
      'Basic pathogen detection',
      'Up to 10 GB storage',
      '50 analysis jobs/month',
      'Standard support',
      'Basic reporting',
      'Community access'
    ],
    popular: false
  },
  {
    id: 'professional',
    name: 'Professional Plan',
    price: 199,
    interval: 'month',
    yearlyPrice: 159,
    features: [
      'Advanced AI analysis',
      'Up to 100 GB storage',
      'Unlimited analysis jobs',
      'Priority support',
      'Advanced reporting',
      'Real-time alerts',
      'API access',
      'Custom workflows'
    ],
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plan',
    price: 599,
    interval: 'month',
    yearlyPrice: 499,
    features: [
      'Complete platform access',
      'Unlimited storage',
      'White-label options',
      '24/7 dedicated support',
      'Custom integrations',
      'Advanced security',
      'SLA guarantees',
      'On-premise deployment'
    ],
    popular: false
  }
]

// Mock recent activity
export const mockRecentActivity = [
  {
    id: '1',
    type: 'upload',
    description: 'Uploaded influenza_samples_2024.fastq',
    timestamp: '2024-12-15T10:30:00Z',
    status: 'completed'
  },
  {
    id: '2',
    type: 'analysis',
    description: 'Pathogen detection analysis completed',
    timestamp: '2024-12-15T12:47:00Z',
    status: 'completed'
  },
  {
    id: '3',
    type: 'alert',
    description: 'High-risk pathogen detected: H5N1',
    timestamp: '2024-12-15T12:50:00Z',
    status: 'alert'
  },
  {
    id: '4',
    type: 'upload',
    description: 'Uploaded covid_variants.fasta',
    timestamp: '2024-12-14T16:45:00Z',
    status: 'processing'
  }
]

// Onboarding related interfaces
export interface OnboardingStep {
  id: string
  title: string
  description: string
  required: boolean
  completed: boolean
}

export interface UserType {
  id: string
  title: string
  description: string
  icon: string
  examples: string[]
  features: string[]
}

export interface OrganizationSuggestion {
  name: string
  type: string
  domain?: string
  verified: boolean
}

export interface ResearchArea {
  id: string
  name: string
  description: string
  category: string
}

export interface PathogenInterest {
  id: string
  name: string
  scientificName?: string
  category: string
  trending: boolean
}

// Mock onboarding data
export const mockUserTypes: UserType[] = [
  {
    id: 'government',
    title: 'Government Researcher',
    description: 'Public health surveillance, outbreak response, and disease monitoring',
    icon: 'Building2',
    examples: ['CDC', 'WHO', 'Ministry of Health', 'FDA', 'NIH'],
    features: ['Real-time alerts', 'Surveillance dashboards', 'Secure data handling', 'Multi-agency collaboration']
  },
  {
    id: 'academic',
    title: 'Academic Scientist',
    description: 'Research, publication, teaching, and scientific collaboration',
    icon: 'GraduationCap',
    examples: ['Universities', 'Research Institutes', 'Medical Schools', 'Graduate Students'],
    features: ['Publication tools', 'Collaboration features', 'Educational resources', 'Student access']
  },
  {
    id: 'industry',
    title: 'Industry Professional',
    description: 'Drug development, diagnostics, vaccine research, and biotechnology',
    icon: 'Factory',
    examples: ['Pharmaceutical Companies', 'Biotech Firms', 'Diagnostic Companies', 'CROs'],
    features: ['API access', 'Bulk processing', 'Commercial licensing', 'Priority support']
  },
  {
    id: 'healthcare',
    title: 'Healthcare Provider',
    description: 'Clinical diagnostics, patient care, and medical decision support',
    icon: 'Heart',
    examples: ['Hospitals', 'Clinical Labs', 'Medical Centers', 'Diagnostic Labs'],
    features: ['Clinical workflows', 'HIPAA compliance', 'Rapid turnaround', 'Integration tools']
  }
]

export const mockOnboardingSteps: OnboardingStep[] = [
  {
    id: 'user-type',
    title: 'Select Your Role',
    description: 'Help us customize your experience',
    required: true,
    completed: false
  },
  {
    id: 'personal-info',
    title: 'Personal Information',
    description: 'Basic profile details',
    required: true,
    completed: false
  },
  {
    id: 'organization',
    title: 'Organization Details',
    description: 'Your institutional affiliation',
    required: true,
    completed: false
  },
  {
    id: 'research-profile',
    title: 'Research Interests',
    description: 'Areas of focus and pathogen interests',
    required: false,
    completed: false
  },
  {
    id: 'technical-profile',
    title: 'Technical Preferences',
    description: 'Tools, formats, and experience level',
    required: false,
    completed: false
  },
  {
    id: 'compliance',
    title: 'Compliance & Security',
    description: 'Regulatory requirements and data handling',
    required: false,
    completed: false
  }
]

export const mockResearchAreas: ResearchArea[] = [
  { id: 'virology', name: 'Virology', description: 'Study of viruses and viral diseases', category: 'Basic Science' },
  { id: 'epidemiology', name: 'Epidemiology', description: 'Disease distribution and determinants', category: 'Public Health' },
  { id: 'microbiology', name: 'Microbiology', description: 'Study of microorganisms', category: 'Basic Science' },
  { id: 'immunology', name: 'Immunology', description: 'Immune system and responses', category: 'Basic Science' },
  { id: 'drug-development', name: 'Drug Development', description: 'Pharmaceutical research and development', category: 'Applied Research' },
  { id: 'diagnostics', name: 'Diagnostics', description: 'Disease detection and testing', category: 'Applied Research' },
  { id: 'vaccine-research', name: 'Vaccine Research', description: 'Vaccine development and testing', category: 'Applied Research' },
  { id: 'surveillance', name: 'Disease Surveillance', description: 'Monitoring disease spread and trends', category: 'Public Health' },
  { id: 'bioinformatics', name: 'Bioinformatics', description: 'Computational biology and data analysis', category: 'Computational' },
  { id: 'genomics', name: 'Genomics', description: 'Genome analysis and sequencing', category: 'Computational' }
]

export const mockPathogenInterests: PathogenInterest[] = [
  { id: 'sars-cov-2', name: 'SARS-CoV-2', scientificName: 'Severe acute respiratory syndrome coronavirus 2', category: 'Coronavirus', trending: true },
  { id: 'influenza', name: 'Influenza', scientificName: 'Influenza virus', category: 'Orthomyxovirus', trending: true },
  { id: 'hiv', name: 'HIV', scientificName: 'Human immunodeficiency virus', category: 'Retrovirus', trending: false },
  { id: 'hepatitis-b', name: 'Hepatitis B', scientificName: 'Hepatitis B virus', category: 'Hepadnavirus', trending: false },
  { id: 'ebola', name: 'Ebola', scientificName: 'Ebola virus', category: 'Filovirus', trending: false },
  { id: 'zika', name: 'Zika', scientificName: 'Zika virus', category: 'Flavivirus', trending: false },
  { id: 'mpox', name: 'Mpox', scientificName: 'Monkeypox virus', category: 'Poxvirus', trending: true },
  { id: 'rsv', name: 'RSV', scientificName: 'Respiratory syncytial virus', category: 'Pneumovirus', trending: true },
  { id: 'avian-flu', name: 'Avian Influenza', scientificName: 'Avian influenza virus', category: 'Orthomyxovirus', trending: true },
  { id: 'dengue', name: 'Dengue', scientificName: 'Dengue virus', category: 'Flavivirus', trending: false }
]

export const mockOrganizationSuggestions: OrganizationSuggestion[] = [
  { name: 'Centers for Disease Control and Prevention', type: 'government', domain: 'cdc.gov', verified: true },
  { name: 'National Institutes of Health', type: 'government', domain: 'nih.gov', verified: true },
  { name: 'World Health Organization', type: 'government', domain: 'who.int', verified: true },
  { name: 'Stanford University', type: 'academic', domain: 'stanford.edu', verified: true },
  { name: 'Harvard Medical School', type: 'academic', domain: 'hms.harvard.edu', verified: true },
  { name: 'Pfizer Inc.', type: 'industry', domain: 'pfizer.com', verified: true },
  { name: 'Moderna Inc.', type: 'industry', domain: 'modernatx.com', verified: true },
  { name: 'Mayo Clinic', type: 'healthcare', domain: 'mayo.edu', verified: true }
]

// Enhanced mock auth with onboarding support
export const mockAuth = {
  async login(email: string, password: string) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = mockUsers.find(u => u.email === email)
    if (user && password === 'demo123') {
      // Store user session
      localStorage.setItem('convergent_user', JSON.stringify(user))
      return { success: true, user }
    }
    
    return { success: false, error: 'Invalid credentials' }
  },

  async register(userData: {
    email: string
    password: string
    firstName: string
    lastName: string
    userType: string
    organizationName?: string
  }) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email)
    if (existingUser) {
      return { success: false, error: 'User already exists' }
    }

    // Create new user
    const newUser: User = {
      id: `user_${Date.now()}`,
      email: userData.email,
      name: `${userData.firstName} ${userData.lastName}`,
      organization: userData.organizationName || 'Unknown Organization',
      role: userData.userType as any,
      subscription: 'trial',
      createdAt: new Date().toISOString(),
      onboardingCompleted: false,
      onboardingStep: 'organization'
    }

    // Store user session
    localStorage.setItem('convergent_user', JSON.stringify(newUser))
    return { success: true, user: newUser }
  },

  async logout() {
    localStorage.removeItem('convergent_user')
    return { success: true }
  },

  async updateOnboardingStep(stepId: string, data: any) {
    const userStr = localStorage.getItem('convergent_user')
    if (!userStr) return { success: false, error: 'No user session' }

    const user = JSON.parse(userStr)
    user.onboardingStep = stepId
    user.onboardingData = { ...user.onboardingData, [stepId]: data }

    localStorage.setItem('convergent_user', JSON.stringify(user))
    return { success: true, user }
  },

  async completeOnboarding() {
    const userStr = localStorage.getItem('convergent_user')
    if (!userStr) return { success: false, error: 'No user session' }

    const user = JSON.parse(userStr)
    user.onboardingCompleted = true
    user.onboardingStep = null

    localStorage.setItem('convergent_user', JSON.stringify(user))
    return { success: true, user }
  }
}

// Utility functions
export const formatFileSize = (bytes: number): string => {
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  if (bytes === 0) return '0 Bytes'
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
}

// Mock Analysis Templates
export const mockAnalysisTemplates: AnalysisTemplate[] = [
  {
    id: 'template_fasttrack_id',
    name: 'FastTrack ID',
    description: 'Rapid pathogen identification using machine learning classification',
    category: 'identification',
    icon: 'Zap',
    estimatedTime: '5-15 minutes',
    complexity: 'standard',
    userTypes: ['government', 'academic', 'industry', 'healthcare'],
    defaultEnabled: true,
    resourceRequirements: {
      cpu: 2,
      memory: '4GB',
      storage: '1GB'
    },
    parameters: [
      {
        id: 'confidence_threshold',
        name: 'Confidence Threshold',
        description: 'Minimum confidence score for pathogen identification',
        type: 'number',
        required: true,
        defaultValue: 0.85,
        min: 0.5,
        max: 1.0
      },
      {
        id: 'database',
        name: 'Reference Database',
        description: 'Database to use for pathogen identification',
        type: 'select',
        required: true,
        defaultValue: 'comprehensive',
        options: ['comprehensive', 'viral', 'bacterial', 'fungal', 'parasitic']
      }
    ]
  },
  {
    id: 'template_phylogeny_enhanced',
    name: 'Phylogenetic Analysis Module',
    description: 'Advanced phylogenetic analysis with CAH database integration, geographic mapping, and novel strain detection',
    category: 'phylogenetics',
    icon: 'GitBranch',
    estimatedTime: '30 min - 3 hours',
    complexity: 'intermediate',
    userTypes: ['academic', 'government', 'industry', 'healthcare'],
    defaultEnabled: true,
    resourceRequirements: {
      cpu: 8,
      memory: '16GB',
      storage: '5GB'
    },
    parameters: [
      {
        id: 'input_method',
        name: 'Input Method',
        description: 'Choose sequence input method',
        type: 'select',
        required: true,
        defaultValue: 'database_search',
        options: ['database_search', 'sequence_upload', 'hybrid']
      },
      {
        id: 'pathogen_query',
        name: 'Pathogen Query',
        description: 'Search pathogen name or taxonomy (for database search)',
        type: 'string',
        required: false,
        defaultValue: 'SARS-CoV-2'
      },
      {
        id: 'geographic_filter',
        name: 'Geographic Region',
        description: 'Filter sequences by geographic region',
        type: 'multiselect',
        required: false,
        options: ['North America', 'Europe', 'Asia', 'Africa', 'South America', 'Oceania', 'Global']
      },
      {
        id: 'host_filter',
        name: 'Host Species',
        description: 'Filter by host species',
        type: 'multiselect',
        required: false,
        options: ['Human', 'Avian', 'Swine', 'Bovine', 'Bat', 'Rodent', 'Other mammals', 'Environmental']
      },
      {
        id: 'max_sequences',
        name: 'Maximum Sequences',
        description: 'Maximum number of sequences to include in analysis',
        type: 'number',
        required: true,
        defaultValue: 500,
        min: 50,
        max: 2000
      },
      {
        id: 'tree_method',
        name: 'Phylogenetic Method',
        description: 'Method for phylogenetic tree construction',
        type: 'select',
        required: true,
        defaultValue: 'maximum_likelihood',
        options: ['maximum_likelihood', 'neighbor_joining', 'bayesian', 'parsimony']
      },
      {
        id: 'bootstrap_replicates',
        name: 'Bootstrap Replicates',
        description: 'Number of bootstrap replicates for confidence estimation',
        type: 'number',
        required: true,
        defaultValue: 1000,
        min: 100,
        max: 5000
      },
      {
        id: 'novelty_detection',
        name: 'Enable Novelty Detection',
        description: 'Automatically detect and score novel strains',
        type: 'boolean',
        required: false,
        defaultValue: true
      },
      {
        id: 'geographic_mapping',
        name: 'Generate Geographic Maps',
        description: 'Create host distribution and geographic spread maps',
        type: 'boolean',
        required: false,
        defaultValue: true
      }
    ]
  },
  {
    id: 'template_variants',
    name: 'Variant Caller',
    description: 'SNP and indel detection with functional annotation',
    category: 'variants',
    icon: 'Search',
    estimatedTime: '30 min - 2 hours',
    complexity: 'intermediate',
    userTypes: ['academic', 'healthcare', 'government'],
    defaultEnabled: true,
    resourceRequirements: {
      cpu: 4,
      memory: '8GB',
      storage: '3GB'
    },
    parameters: [
      {
        id: 'reference_genome',
        name: 'Reference Genome',
        description: 'Reference genome for variant calling',
        type: 'select',
        required: true,
        defaultValue: 'auto_detect',
        options: ['auto_detect', 'sars_cov_2', 'influenza_a', 'custom']
      },
      {
        id: 'min_quality',
        name: 'Minimum Quality Score',
        description: 'Minimum quality score for variant calling',
        type: 'number',
        required: true,
        defaultValue: 20,
        min: 10,
        max: 50
      }
    ]
  },
  {
    id: 'template_resistance',
    name: 'Resistance Panel',
    description: 'Drug resistance marker detection and annotation',
    category: 'resistance',
    icon: 'Shield',
    estimatedTime: '15-45 minutes',
    complexity: 'standard',
    userTypes: ['healthcare', 'government', 'industry'],
    defaultEnabled: true,
    resourceRequirements: {
      cpu: 2,
      memory: '4GB',
      storage: '2GB'
    },
    parameters: [
      {
        id: 'resistance_database',
        name: 'Resistance Database',
        description: 'Database for resistance marker detection',
        type: 'select',
        required: true,
        defaultValue: 'comprehensive',
        options: ['comprehensive', 'antibiotic', 'antiviral', 'antifungal']
      }
    ]
  },
  {
    id: 'template_outbreak',
    name: 'Outbreak Tracer',
    description: 'Epidemiological analysis and transmission mapping',
    category: 'surveillance',
    icon: 'MapPin',
    estimatedTime: '2-8 hours',
    complexity: 'advanced',
    userTypes: ['government', 'healthcare', 'academic'],
    defaultEnabled: false,
    resourceRequirements: {
      cpu: 12,
      memory: '32GB',
      storage: '10GB'
    },
    parameters: [
      {
        id: 'geographic_data',
        name: 'Include Geographic Data',
        description: 'Include geographic information in analysis',
        type: 'boolean',
        required: false,
        defaultValue: true
      },
      {
        id: 'time_window',
        name: 'Time Window (days)',
        description: 'Time window for outbreak investigation',
        type: 'number',
        required: true,
        defaultValue: 30,
        min: 1,
        max: 365
      }
    ]
  },
  {
    id: 'template_protein_structure',
    name: 'Preliminary Amino Acid Structure Analysis Module',
    description: 'AI-powered protein structure prediction with secondary structure analysis and 3D modeling for drug discovery',
    category: 'custom',
    icon: 'Box',
    estimatedTime: '15-45 minutes',
    complexity: 'intermediate',
    userTypes: ['academic', 'industry', 'government', 'healthcare'],
    defaultEnabled: true,
    resourceRequirements: {
      cpu: 8,
      memory: '16GB',
      storage: '2GB'
    },
    parameters: [
      {
        id: 'input_method',
        name: 'Input Method',
        description: 'Choose sequence input method',
        type: 'select',
        required: true,
        defaultValue: 'sequence_input',
        options: ['sequence_input', 'protein_lookup', 'comparative_analysis']
      },
      {
        id: 'amino_acid_sequence',
        name: 'Amino Acid Sequence',
        description: 'Enter protein sequence in single-letter amino acid code',
        type: 'string',
        required: true,
        defaultValue: 'MKFLILLFNILCLFPVLAADNHGVGPQGASGVDPITFDINSNQTGPAFLTAVEMAGVKYLQVQHGSNVNIHRLVEGNVVIWGQKQASNPRTSPVEPGLFTSRVPMGNVRRQTDNRVSCDAELLMNQQVNMVSSELAVCKTKQMVAVLRDLIPVDQMRLTVNIESNPDFVQGVVQKLPGAQSGAIYMKVEQCSLPPPRVPTVAGGDQISASTTQDHIEMIQSSSLEGIYDKQTAVYCSARWTGRSPGRLPQSYQGLNNLGDTHAAIAYNHTSGSEVTPVVVLFYPLPLPQSPACLMRRIYQFGFSLGFQIDLP'
      },
      {
        id: 'protein_name',
        name: 'Protein Name',
        description: 'Optional protein name or identifier',
        type: 'string',
        required: false,
        defaultValue: ''
      },
      {
        id: 'prediction_method',
        name: 'Structure Prediction Method',
        description: 'AI method for structure prediction',
        type: 'select',
        required: true,
        defaultValue: 'alphafold',
        options: ['alphafold', 'colabfold', 'homology', 'ab_initio']
      },
      {
        id: 'confidence_threshold',
        name: 'Confidence Threshold',
        description: 'Minimum confidence score for reliable predictions',
        type: 'number',
        required: true,
        defaultValue: 70,
        min: 50,
        max: 95
      },
      {
        id: 'include_domains',
        name: 'Include Functional Domains',
        description: 'Predict and analyze functional domains',
        type: 'boolean',
        required: false,
        defaultValue: true
      },
      {
        id: 'binding_sites',
        name: 'Predict Binding Sites',
        description: 'Identify potential drug binding sites',
        type: 'boolean',
        required: false,
        defaultValue: true
      },
      {
        id: 'drug_target_analysis',
        name: 'Drug Target Assessment',
        description: 'Analyze therapeutic potential and druggability',
        type: 'boolean',
        required: false,
        defaultValue: true
      }
    ]
  },
  {
    id: 'template_mutation_engine',
    name: 'Computational Mutation Engine',
    description: 'Systematic mutagenesis and drug resistance prediction through AI-powered evolution forecasting',
    category: 'custom',
    icon: 'Zap',
    estimatedTime: '2-4 hours',
    complexity: 'advanced',
    userTypes: ['government', 'academic', 'industry'],
    defaultEnabled: true,
    resourceRequirements: {
      cpu: 16,
      memory: '64GB',
      storage: '20GB'
    },
    parameters: [
      {
        id: 'input_method',
        name: 'Input Method',
        description: 'Choose input type for mutation analysis',
        type: 'select',
        required: true,
        options: ['sequence_based', 'structure_guided', 'evolutionary_informed', 'resistance_focused'],
        defaultValue: 'sequence_based'
      },
      {
        id: 'protein_name',
        name: 'Protein Name',
        description: 'Name of the target protein for analysis',
        type: 'string',
        required: true,
        defaultValue: 'SARS-CoV-2 Spike Protein RBD'
      },
      {
        id: 'max_mutations',
        name: 'Maximum Mutations',
        description: 'Maximum number of mutations per variant',
        type: 'number',
        required: true,
        min: 1,
        max: 10,
        defaultValue: 4
      },
      {
        id: 'generate_escape_maps',
        name: 'Generate Escape Maps',
        description: 'Create resistance and escape pathway visualizations',
        type: 'boolean',
        required: false,
        defaultValue: true
      }
    ]
  }
]

// Mock Enhanced Analysis Jobs
export const mockEnhancedAnalysisJobs: EnhancedAnalysisJob[] = [
  {
    id: 'job_001',
    templateId: 'template_fasttrack_id',
    name: 'H5N1 Surveillance FastTrack',
    datasetId: 'ds_001',
    userId: 'user_1',
    status: 'running',
    progress: 65,
    currentStep: 'Sequence Classification',
    totalSteps: 4,
    priority: 'high',
    parameters: {
      confidence_threshold: 0.9,
      database: 'comprehensive'
    },
    resourceUsage: {
      cpu: 85,
      memory: 65,
      storage: 15
    },
    estimatedTimeRemaining: 8,
    startedAt: '2024-12-15T14:30:00Z',
    lastUpdated: '2024-12-15T14:45:00Z',
    logs: [
      {
        timestamp: '2024-12-15T14:30:00Z',
        level: 'info',
        message: 'Job initiated successfully',
        step: 'Initialization'
      },
      {
        timestamp: '2024-12-15T14:32:00Z',
        level: 'info',
        message: 'Quality control completed - 98.5% sequences passed',
        step: 'Quality Control'
      },
      {
        timestamp: '2024-12-15T14:35:00Z',
        level: 'info',
        message: 'Database alignment in progress',
        step: 'Database Alignment'
      }
    ],
    notifications: {
      onComplete: true,
      onError: true,
      email: true,
      inApp: true
    }
  },
  {
    id: 'job_002',
    templateId: 'template_phylogeny',
    name: 'SARS-CoV-2 Phylogenetic Study',
    datasetId: 'ds_002',
    userId: 'user_2',
    status: 'queued',
    progress: 0,
    currentStep: 'Waiting in queue',
    totalSteps: 6,
    priority: 'normal',
    queuePosition: 2,
    parameters: {
      alignment_method: 'mafft',
      tree_method: 'maximum_likelihood',
      bootstrap_replicates: 1000
    },
    resourceUsage: {
      cpu: 0,
      memory: 0,
      storage: 0
    },
    lastUpdated: '2024-12-15T14:20:00Z',
    logs: [
      {
        timestamp: '2024-12-15T14:20:00Z',
        level: 'info',
        message: 'Job queued successfully',
        step: 'Queue'
      }
    ],
    notifications: {
      onComplete: true,
      onError: true,
      email: false,
      inApp: true
    }
  },
  {
    id: 'job_003',
    templateId: 'template_resistance',
    name: 'Antibiotic Resistance Screening',
    datasetId: 'ds_003',
    userId: 'user_3',
    status: 'completed',
    progress: 100,
    currentStep: 'Completed',
    totalSteps: 3,
    priority: 'normal',
    parameters: {
      resistance_database: 'antibiotic'
    },
    resourceUsage: {
      cpu: 0,
      memory: 0,
      storage: 0
    },
    startedAt: '2024-12-15T13:15:00Z',
    completedAt: '2024-12-15T13:45:00Z',
    lastUpdated: '2024-12-15T13:45:00Z',
    logs: [
      {
        timestamp: '2024-12-15T13:15:00Z',
        level: 'info',
        message: 'Analysis started',
        step: 'Initialization'
      },
      {
        timestamp: '2024-12-15T13:45:00Z',
        level: 'info',
        message: 'Analysis completed successfully',
        step: 'Finalization'
      }
    ],
    results: {
      summary: {
        pathogensDetected: 3,
        confidence: 0.94,
        totalSequences: 150,
        processedSequences: 148
      },
      files: [
        {
          name: 'resistance_report.pdf',
          type: 'report',
          size: 2048576,
          url: '/results/job_003/resistance_report.pdf'
        },
        {
          name: 'resistance_data.csv',
          type: 'data',
          size: 51200,
          url: '/results/job_003/resistance_data.csv'
        }
      ],
      visualizations: [
        {
          type: 'coverage',
          data: { /* mock chart data */ }
        }
      ]
    },
    notifications: {
      onComplete: true,
      onError: true,
      email: true,
      inApp: true
    }
  }
]

// Mock System Resources
export const mockSystemResources: SystemResources = {
  cpu: {
    used: 156,
    available: 512,
    queued: 24
  },
  memory: {
    used: '384GB',
    available: '1TB',
    percentage: 38
  },
  storage: {
    used: '2.3TB',
    available: '10TB',
    percentage: 23
  },
  activeJobs: 8,
  queuedJobs: 12,
  completedToday: 47
}

// Enhanced Phylogenetic Analysis Interfaces
export interface PhylogeneticNode {
  id: string
  name: string
  strain: string
  species: string
  host: string
  location: string
  country: string
  isolationDate: string
  bootstrap: number
  branchLength: number
  noveltyScore: number
  isNovel: boolean
  children?: PhylogeneticNode[]
  x?: number
  y?: number
}

export interface GeographicDistribution {
  country: string
  coordinates: [number, number]
  strainCount: number
  hostSpecies: string[]
  novelStrains: number
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
}

export interface HostAssociation {
  species: string
  count: number
  prevalence: number
  countries: string[]
  riskFactors: string[]
  transmissionPotential: number
}

export interface NovelStrain {
  sequenceId: string
  strainName: string
  noveltyScore: number
  nearestNeighbor: string
  geneticDistance: number
  significance: 'high' | 'medium' | 'low'
  potentialNewSpecies: boolean
  firstDetection: string
  location: string
  host: string
  riskAssessment: string
}

export interface PhylogeneticAnalysisResult {
  id: string
  analysisName: string
  pathogenName: string
  status: 'completed' | 'processing' | 'failed'
  completedAt: string
  processingTime: number
  inputMethod: 'database_search' | 'sequence_upload' | 'hybrid_approach'
  
  summary: {
    totalSequences: number
    novelStrainsDetected: number
    crossSpeciesEvents: number
    overallRiskLevel: 'low' | 'medium' | 'high' | 'critical'
    countriesRepresented: number
    hostSpecies: number
    confidenceScore: number
    treeQuality: number
  }
  
  phylogeneticTree: {
    newickFormat: string
    rootedTree: boolean
    bootstrapSupport: number
    maxLikelihoodScore: number
    treeStatistics: {
      totalTips: number
      internalNodes: number
      treeLength: number
      clocklikeness: number
    }
    nodes: Array<{
      id: string
      name: string
      x: number
      y: number
      children?: string[]
    }>
  }
  
  novelStrains: Array<{
    id: string
    name: string
    noveltyScore: number
    cladeAssignment: string
    geographicOrigin: string
    hostSpecies: string
    pathogenicityRisk: 'low' | 'medium' | 'high' | 'critical'
    mutationProfile: string[]
    clinicalSignificance: string
  }>
  
  geographicDistribution: GeographicDistribution[]
  
  hostAnalysis: {
    primaryHosts: string[]
    spilloverEvents: Array<{
      fromHost: string
      toHost: string
      likelihood: number
      timeEstimate: string
    }>
    zoonoticPotential: number
  }
  
  hostAssociations: Array<{
    species: string
    count: number
    prevalence: number
    countries: string[]
    transmissionPotential: 'low' | 'medium' | 'high' | 'critical'
  }>
  
  insights: Array<{
    id: string
    type: 'recommendation' | 'warning' | 'trend'
    severity: 'low' | 'medium' | 'high' | 'critical'
    title: string
    description: string
    actionableSteps: string[]
  }>
  
  // Add threat assessment
  threatAssessment: ThreatAssessment
  
  files: Array<{
    id: string
    name: string
    type: string
    size: number
    url: string
  }>
}

// Mock Phylogenetic Analysis Results
// Mock Protein Structure Results
export const mockProteinStructureResults: ProteinStructureResult[] = [
  {
    id: 'protein_result_001',
    proteinName: 'SARS-CoV-2 Spike Protein RBD',
    sequence: 'MKFLILLFNILCLFPVLAADNHGVGPQGASGVDPITFDINSNQTGPAFLTAVEMAGVKYLQVQHGSNVNIHRLVEGNVVIWGQKQASNPRTSPVEPGLFTSRVPMGNVRRQTDNRVSCDAELLMNQQVNMVSSELAVCKTKQMVAVLRDLIPVDQMRLTVNIESNPDFVQGVVQKLPGAQSGAIYMKVEQCSLPPPRVPTVAGGDQISASTTQDHIEMIQSSSLEGIYDKQTAVYCSARWTGRSPGRLPQSYQGLNNLGDTHAAIAYNHTSGSEVTPVVVLFYPLPLPQSPACLMRRIYQFGFSLGFQIDLP',
    sequenceLength: 357,
    globalConfidence: 87.4,
    predictionMethod: 'alphafold',
    processingTime: 23.5,
    
         secondaryStructure: {
       elements: [
         {
           type: 'alpha-helix',
           startPosition: 45,
           endPosition: 67,
           confidence: 92.3,
           length: 23
         },
         {
           type: 'beta-sheet',
           startPosition: 85,
           endPosition: 92,
           confidence: 88.7,
           antiparallel: true
         },
         {
           type: 'turn',
           startPosition: 120,
           endPosition: 125,
           confidence: 76.2,
           flexibility: 85.4
         },
         {
           type: 'coil',
           startPosition: 200,
           endPosition: 230,
           confidence: 71.8,
           disorder: 45.6
         }
       ],
       helixContent: 28.5,
       sheetContent: 31.2,
       turnContent: 15.8,
       coilContent: 24.5,
       overallStability: 82.3,
       structureSequence: 'MKFLILLFNILCLFPVLAADNHGVGPQGASGVDPITFDINSNQTGPAFLTAVEMAGVKYLQVQHGSNVNIHRLVEGNVVIWGQKQASNPRTSPVEPGLFTSRVPMGNVRRQTDNRVSCDAELLMNQQVNMVSSELAVCKTKQMVAVLRDLIPVDQMRLTVNIESNPDFVQGVVQKLPGAQSGAIYMKVEQCSLPPPRVPTVAGGDQISASTTQDHIEMIQSSSLEGIYDKQTAVYCSARWTGRSPGRLPQSYQGLNNLGDTHAAIAYNHTSGSEVTPVVVLFYPLPLPQSPACLMRRIYQFGFSLGFQIDLP'
     },
    
    drugTargetAnalysis: {
      druggabilityScore: 88.4,
      therapeuticPotential: 'high',
      noveltyScore: 50,
      targetClass: 'Neutralizing Antibody BNT162b2',
      diseases: ['SARS-CoV-2']
    },
    
    bindingSites: [
      {
        id: 'binding_site_001',
        name: 'ACE2 Receptor Binding Interface',
        residues: [417, 446, 453, 456, 475, 484, 486, 487, 489, 493, 494, 496, 498, 501, 502, 505],
        siteType: 'active_site',
        confidence: 88.4,
        druggability: 88.4,
        description: 'Interface for ACE2 receptor binding'
      },
      {
        id: 'binding_site_002',
        name: 'Potential Allosteric Regulatory Site',
        residues: [346, 356, 362, 370, 374, 375, 382, 383, 384, 386],
        siteType: 'allosteric',
        confidence: 76.9,
        druggability: 76.9,
        description: 'Site for allosteric modulation'
      }
    ],
    
         functionalDomains: [
       {
         name: 'Receptor Binding Domain',
         startPosition: 319,
         endPosition: 541,
         function: 'ACE2 receptor binding for viral entry',
         confidence: 94.2,
         conservationScore: 94.2,
         drugTargetPotential: 96.8
       },
       {
         name: 'N-terminal Domain',
         startPosition: 14,
         endPosition: 305,
         function: 'Structural support and immune evasion',
         confidence: 78.9,
         conservationScore: 78.9,
         drugTargetPotential: 96.8
       }
          ],
     
     structuralFeatures: {
       disulfideBonds: [
         { cys1: 336, cys2: 361, confidence: 95.8 },
         { cys1: 379, cys2: 432, confidence: 92.1 },
         { cys1: 391, cys2: 525, confidence: 89.4 }
       ],
       hydrophobicRegions: [
         { start: 67, end: 89, score: 87.3 },
         { start: 145, end: 178, score: 82.1 },
         { start: 210, end: 235, score: 78.9 }
       ],
       flexibleRegions: [
         { start: 470, end: 490, mobility: 76.8 },
         { start: 614, end: 635, mobility: 81.2 },
         { start: 89, end: 105, mobility: 69.5 }
       ]
     },
     
     structureAnalysis: {
      domains: [
        {
          name: 'Receptor Binding Domain',
          start: 319,
          end: 541,
          confidence: 94.2,
          function: 'ACE2 receptor binding for viral entry'
        },
        {
          name: 'N-terminal Domain',
          start: 14,
          end: 305,
          confidence: 78.9,
          function: 'Structural support and immune evasion'
        }
      ],
      bindingSites: [
        {
          name: 'ACE2 Receptor Binding Interface',
          residues: [417, 446, 453, 456, 475, 484, 486, 487, 489, 493, 494, 496, 498, 501, 502, 505],
          ligand: 'Neutralizing Antibody BNT162b2',
          affinity: 88.4
        },
        {
          name: 'Potential Allosteric Regulatory Site',
          residues: [346, 356, 362, 370, 374, 375, 382, 383, 384, 386],
          ligand: 'Antiviral Compound AVI-7288',
          affinity: 76.9
        }
      ],
      drugTargets: [
        {
          name: 'ACE2 Receptor Binding Domain',
          druggability: 96.8,
          bindingPocket: {
            residues: [417, 453, 455, 456, 473, 484, 493, 496, 498, 501, 502, 505],
            volume: 12.4,
            hydrophobicity: 0.15
          }
        },
        {
          name: 'Small Molecule Inhibitor Binding Site',
          druggability: 8.7,
          bindingPocket: {
            residues: [440, 441, 442, 446, 447, 449, 453, 454],
            volume: 2.3,
            hydrophobicity: 2.3
          }
        }
      ]
    },
    
    qualityMetrics: {
      ramachandranFavored: 94.8,
      clashScore: 2.1,
      molprobityScore: 91.3,
      modelConfidence: 87.6,
      geometryScore: 90,
      physicsScore: 85
    },
    
    threatAssessment: {
      id: 'threat_assessment_protein_001',
      pathogenName: 'SARS-CoV-2',
      variantName: 'Novel Strain Alpha-7',
      analysisDate: '2024-12-15T15:30:00Z',
      metrics: {
        mutationCount: {
          value: 2,
          score: 50,
          category: 'high'
        },
        mutationType: {
          transitions: 3,
          transversions: 1,
          score: 50,
          category: 'high'
        },
        distribution: {
          scope: 'regional',
          score: 50,
          geographicCoverage: ['Europe', 'North America', 'Asia']
        },
        humanProximity: {
          environment: 'urban',
          score: 100,
          populationAtRisk: 15000000
        },
        livestockProximity: {
          productionType: 'mixed',
          score: 100,
          animalDensity: 85000
        },
        spilloverRisk: {
          expertScore: 85,
          confidence: 0.92,
          riskFactors: [
            'High transmissibility',
            'Immune evasion potential',
            'Zoonotic reservoir maintenance',
            'Urban environment exposure'
          ]
        }
      },
      totalScore: 435,
      riskLevel: 'high',
      recommendations: [
        'Priority monitoring and intervention',
        'Increase laboratory testing capacity',
        'Deploy rapid response teams',
        'Strengthen surveillance networks',
        'Prepare contingency plans'
      ],
      monitoring: {
        frequency: 'weekly',
        priority: 'high'
      },
      validatedBy: 'Dr. Sarah Chen, PhD - Evolutionary Virology',
      lastUpdated: '2024-12-15T16:00:00Z'
    }
  }
]

export const mockPhylogeneticResults: PhylogeneticAnalysisResult[] = [
  {
    id: 'result_phylo_001',
    analysisName: 'SARS-CoV-2 Phylogenetic Analysis',
    pathogenName: 'SARS-CoV-2',
    status: 'completed',
    completedAt: '2024-12-15T15:30:00Z',
    processingTime: 2400, // 40 minutes
    inputMethod: 'sequence_upload',
    
    summary: {
      totalSequences: 487,
      novelStrainsDetected: 3,
      crossSpeciesEvents: 2,
      overallRiskLevel: 'medium',
      countriesRepresented: 23,
      hostSpecies: 7,
      confidenceScore: 0.92,
      treeQuality: 0.89
    },
    
    phylogeneticTree: {
      newickFormat: '((((SARS-CoV-2_Wuhan:0.001,SARS-CoV-2_Alpha:0.003):0.002,(SARS-CoV-2_Delta:0.004,SARS-CoV-2_Omicron:0.006):0.001):0.005,Novel_Strain_001:0.012):0.008,Outgroup:0.025);',
      rootedTree: true,
      bootstrapSupport: 95,
      maxLikelihoodScore: 0.98,
      treeStatistics: {
        totalTips: 487,
        internalNodes: 486,
        treeLength: 0.158,
        clocklikeness: 0.73
      },
      nodes: [
        { id: 'node_1', name: 'SARS-CoV-2_Wuhan', x: 100, y: 50 },
        { id: 'node_2', name: 'SARS-CoV-2_Alpha', x: 120, y: 70 },
        { id: 'node_3', name: 'SARS-CoV-2_Delta', x: 140, y: 90 },
        { id: 'node_4', name: 'SARS-CoV-2_Omicron', x: 160, y: 110 },
        { id: 'node_5', name: 'Novel_Strain_001', x: 180, y: 130 }
      ]
    },
    
    novelStrains: [
      {
        id: 'novel_strain_001',
        name: 'SARS-CoV-2_X1_variant',
        noveltyScore: 0.87,
        cladeAssignment: 'X1',
        geographicOrigin: 'Copenhagen, Denmark',
        hostSpecies: 'Mink',
        pathogenicityRisk: 'high',
        mutationProfile: ['K417N', 'E484K', 'N501Y'],
        clinicalSignificance: 'Potential zoonotic transmission, enhanced surveillance recommended'
      },
      {
        id: 'novel_strain_002',
        name: 'SARS-CoV-2_Y2_lineage',
        noveltyScore: 0.73,
        cladeAssignment: 'Y2',
        geographicOrigin: 'Montana, USA',
        hostSpecies: 'White-tailed deer',
        pathogenicityRisk: 'medium',
        mutationProfile: ['Delta_AY.4'],
        clinicalSignificance: 'Wildlife adaptation signatures, monitor for spillback'
      }
    ],
    
    geographicDistribution: [
      {
        country: 'China',
        region: 'Wuhan',
        strainCount: 124,
        coordinates: [104.1954, 35.8617],
        hostSpecies: ['Human', 'Bat'],
        novelStrains: 2,
        riskLevel: 'low'
      },
      {
        country: 'United States',
        region: 'Kentucky',
        strainCount: 98,
        coordinates: [-84.482, 37.6156],
        hostSpecies: ['Human', 'White-tailed deer'],
        novelStrains: 1,
        riskLevel: 'medium'
      },
      {
        country: 'Denmark',
        strainCount: 45,
        coordinates: [9.5018, 56.2639],
        hostSpecies: ['Human', 'Mink'],
        novelStrains: 3,
        riskLevel: 'high'
      },
      {
        country: 'Brazil',
        strainCount: 67,
        coordinates: [-64.8615, -3.7696],
        hostSpecies: ['Human', 'Jaguar', 'Capybara'],
        novelStrains: 0,
        riskLevel: 'medium'
      }
    ],
    
    hostAnalysis: {
      primaryHosts: ['Human', 'Bat', 'Mink', 'White-tailed deer'],
      spilloverEvents: [
        {
          fromHost: 'Human',
          toHost: 'Bat',
          likelihood: 0.95,
          timeEstimate: '1-2 months'
        },
        {
          fromHost: 'Bat',
          toHost: 'Mink',
          likelihood: 0.78,
          timeEstimate: '2-3 months'
        },
        {
          fromHost: 'Mink',
          toHost: 'White-tailed deer',
          likelihood: 0.45,
          timeEstimate: '3-4 months'
        }
      ],
      zoonoticPotential: 0.95
    },
    
    threatAssessment: {
      id: 'threat_assessment_phylo_001',
      pathogenName: 'SARS-CoV-2',
      variantName: 'Novel Strain Alpha-7',
      analysisDate: '2024-12-15T15:30:00Z',
      metrics: {
        mutationCount: {
          value: 2,
          score: 50,
          category: 'high'
        },
        mutationType: {
          transitions: 3,
          transversions: 1,
          score: 50,
          category: 'high'
        },
        distribution: {
          scope: 'regional',
          score: 50,
          geographicCoverage: ['Europe', 'North America', 'Asia']
        },
        humanProximity: {
          environment: 'urban',
          score: 100,
          populationAtRisk: 15000000
        },
        livestockProximity: {
          productionType: 'mixed',
          score: 100,
          animalDensity: 85000
        },
        spilloverRisk: {
          expertScore: 85,
          confidence: 0.92,
          riskFactors: [
            'High transmissibility',
            'Immune evasion potential',
            'Zoonotic reservoir maintenance',
            'Urban environment exposure'
          ]
        }
      },
      totalScore: 435,
      riskLevel: 'high',
      recommendations: [
        'Priority monitoring and intervention',
        'Increase laboratory testing capacity',
        'Deploy rapid response teams',
        'Strengthen surveillance networks',
        'Prepare contingency plans'
      ],
      monitoring: {
        frequency: 'weekly',
        priority: 'high'
      },
      validatedBy: 'Dr. Sarah Chen, PhD - Evolutionary Virology',
      lastUpdated: '2024-12-15T16:00:00Z'
    },
    
    hostAssociations: [
      {
        species: 'Homo sapiens',
        count: 245,
        prevalence: 50.3,
        countries: ['USA', 'UK', 'Germany', 'France'],
        transmissionPotential: 'high'
      },
      {
        species: 'Mustela vison (Mink)',
        count: 89,
        prevalence: 18.3,
        countries: ['Denmark', 'Netherlands'],
        transmissionPotential: 'critical'
      },
      {
        species: 'Odocoileus virginianus (White-tailed deer)',
        count: 67,
        prevalence: 13.8,
        countries: ['USA', 'Canada'],
        transmissionPotential: 'medium'
      },
      {
        species: 'Felis catus (Domestic cat)',
        count: 43,
        prevalence: 8.8,
        countries: ['USA', 'UK', 'Italy'],
        transmissionPotential: 'low'
      },
      {
        species: 'Canis lupus familiaris (Domestic dog)',
        count: 32,
        prevalence: 6.6,
        countries: ['USA', 'UK', 'Spain'],
        transmissionPotential: 'low'
      },
      {
        species: 'Panthera leo (Lion)',
        count: 8,
        prevalence: 1.6,
        countries: ['South Africa'],
        transmissionPotential: 'medium'
      },
      {
        species: 'Panthera tigris (Tiger)',
        count: 3,
        prevalence: 0.6,
        countries: ['India', 'USA'],
        transmissionPotential: 'medium'
      }
    ],
    
    insights: [
      {
        id: 'insight_001',
        type: 'warning',
        severity: 'high',
        title: 'Novel Strain Detection in Mink Population',
        description: 'Three novel SARS-CoV-2 strains detected in Danish mink farms show enhanced zoonotic transmission potential.',
        actionableSteps: [
          'Implement enhanced surveillance in mink farming regions',
          'Develop strain-specific diagnostic protocols',
          'Coordinate with veterinary authorities for containment measures'
        ]
      },
      {
        id: 'insight_002',
        type: 'recommendation',
        severity: 'medium',
        title: 'Wildlife Reservoir Monitoring',
        description: 'White-tailed deer populations showing sustained viral circulation with adaptation signatures.',
        actionableSteps: [
          'Establish wildlife monitoring programs',
          'Assess spillback risk to human populations',
          'Monitor hunting and wildlife interaction zones'
        ]
      },
      {
        id: 'insight_003',
        type: 'trend',
        severity: 'low',
        title: 'Cross-Species Transmission Patterns',
        description: 'Analysis reveals specific mutation patterns associated with host species adaptation.',
        actionableSteps: [
          'Update phylogenetic models with host-specific parameters',
          'Develop predictive algorithms for future spillover events',
          'Enhance One Health surveillance frameworks'
        ]
      }
    ],
    
    files: [
      {
        id: 'phylo_file_001',
        name: 'phylogenetic_tree.svg',
        type: 'svg',
        size: 256000,
        url: '/results/phylo_result_001/tree.svg'
      },
      {
        id: 'phylo_file_002',
        name: 'bootstrap_support.png',
        type: 'png',
        size: 128000,
        url: '/results/phylo_result_001/bootstrap_support.png'
      },
      {
        id: 'phylo_file_003',
        name: 'geographic_distribution.png',
        type: 'png',
        size: 128000,
        url: '/results/phylo_result_001/geographic_distribution.png'
      },
      {
        id: 'phylo_file_004',
        name: 'host_analysis.png',
        type: 'png',
        size: 128000,
        url: '/results/phylo_result_001/host_analysis.png'
      },
      {
        id: 'phylo_file_005',
        name: 'threat_assessment.pdf',
        type: 'pdf',
        size: 2048576,
        url: '/results/phylo_result_001/threat_assessment.pdf'
      }
    ]
  }
]

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const getStatusColor = (status: string): string => {
  const colors = {
    'completed': 'bg-green-100 text-green-800',
    'processing': 'bg-blue-100 text-blue-800',
    'running': 'bg-blue-100 text-blue-800',
    'pending': 'bg-yellow-100 text-yellow-800',
    'uploaded': 'bg-gray-100 text-gray-800',
    'failed': 'bg-red-100 text-red-800',
    'error': 'bg-red-100 text-red-800',
    'alert': 'bg-red-100 text-red-800'
  }
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
} 

// Computational Mutation Engine Interfaces
export interface MutationPosition {
  position: number
  wildTypeResidue: string
  mutantResidue: string
  mutationType: 'conservative' | 'radical' | 'charge_reversal' | 'hydrophobic_polar'
}

export interface MutationVariant {
  id: string
  variantName: string
  mutations: MutationPosition[]
  mutationCount: number
  bindingAffinity: number // Relative to wild-type (1.0 = same, 0.1 = 10x weaker, 10.0 = 10x stronger)
  structuralStability: number // ΔΔG folding energy
  resistanceScore: number // 0-100 scale
  evolutionaryFitness: number
  clinicalRelevance: 'low' | 'medium' | 'high' | 'critical'
  emergenceProbability: number // 0-1 scale
  timeToEmergence: number // Estimated months
}

export interface ResistancePathway {
  pathwayId: string
  pathwayName: string
  startingVariant: string
  intermediateSteps: MutationVariant[]
  finalResistantForm: MutationVariant
  pathwayProbability: number
  resistanceBarrier: number // Number of mutations required
  clinicalDetectability: number
}

export interface DrugTarget {
  targetId: string
  targetName: string
  targetType: 'receptor_binding' | 'enzyme_active_site' | 'allosteric_site' | 'protein_interface'
  bindingSiteResidues: number[]
  drugName: string
  nativeAffinity: number
  resistanceMutations: MutationPosition[]
  foldResistance: number
}

export interface EvolutionaryLandscape {
  fitnessScores: Array<{
    mutations: MutationPosition[]
    fitness: number
    viability: boolean
  }>
  fitnesssPeaks: Array<{
    peakId: string
    mutations: MutationPosition[]
    fitness: number
    accessibility: number
  }>
  evolutionaryTrajectories: Array<{
    startPoint: MutationPosition[]
    endPoint: MutationPosition[]
    pathway: MutationPosition[][]
    probability: number
  }>
}

export interface CombinationTherapy {
  therapyId: string
  therapyName: string
  targetCombination: DrugTarget[]
  synergisticEffect: number
  resistanceBarrier: number
  effectiveness: number
  sideEffectProfile: string
  recommendationStrength: 'weak' | 'moderate' | 'strong' | 'very_strong'
}

export interface MutationEngineResult {
  id: string
  proteinName: string
  wildTypeSequence: string
  sequenceLength: number
  analysisMethod: string
  totalVariantsAnalyzed: number
  processingTime: number
  
  singleMutants: MutationVariant[]
  doubleMutants: MutationVariant[]
  tripleMutants: MutationVariant[]
  quadrupleMutants: MutationVariant[]
  
  drugTargets: DrugTarget[]
  resistancePathways: ResistancePathway[]
  combinationTherapies: CombinationTherapy[]
  evolutionaryLandscape: EvolutionaryLandscape
  emergentVariants: MutationVariant[]
  resistancePredictions: Array<{
    drugName: string
    resistanceProbability: number
    timeToResistance: number
    keyMutations: MutationPosition[]
  }>
  
  predictionConfidence: number
  structuralCoverage: number
  experimentalValidation: number
  
  // Add threat assessment
  threatAssessment: ThreatAssessment
}

// Mock Mutation Engine Results
export const mockMutationResults: MutationEngineResult[] = [
  {
    id: 'mutation_result_001',
    proteinName: 'SARS-CoV-2 Spike Protein RBD',
    wildTypeSequence: 'MKFLILLFNILCLFPVLAADNHGVGPQGASGVDPITFDINSNQTGPAFLTAVEMAGVKYLQVQHGSNVNIHRLVEGNVVIWGQKQASNPRTSPVEPGLFTSRVPMGNVRRQTDNRVSCDAELLMNQQVNMVSSELAVCKTKQMVAVLRDLIPVDQMRLTVNIESNPDFVQGVVQKLPGAQSGAIYMKVEQCSLPPPRVPTVAGGDQISASTTQDHIEMIQSSSLEGIYDKQTAVYCSARWTGRSPGRLPQSYQGLNNLGDTHAAIAYNHTSGSEVTPVVVLFYPLPLPQSPACLMRRIYQFGFSLGFQIDLP',
    sequenceLength: 357,
    analysisMethod: 'systematic_scanning',
    totalVariantsAnalyzed: 7854,
    processingTime: 127.3,
    
    singleMutants: [
      {
        id: 'single_001',
        variantName: 'K417N',
        mutations: [{ position: 417, wildTypeResidue: 'K', mutantResidue: 'N', mutationType: 'charge_reversal' }],
        mutationCount: 1,
        bindingAffinity: 1.8,
        structuralStability: -1.2,
        resistanceScore: 34,
        evolutionaryFitness: 0.92,
        clinicalRelevance: 'high',
        emergenceProbability: 0.78,
        timeToEmergence: 3.2
      },
      {
        id: 'single_002', 
        variantName: 'E484K',
        mutations: [{ position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' }],
        mutationCount: 1,
        bindingAffinity: 0.7,
        structuralStability: -0.8,
        resistanceScore: 67,
        evolutionaryFitness: 0.89,
        clinicalRelevance: 'critical',
        emergenceProbability: 0.85,
        timeToEmergence: 2.1
      },
      {
        id: 'single_003',
        variantName: 'N501Y',
        mutations: [{ position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' }],
        mutationCount: 1,
        bindingAffinity: 2.4,
        structuralStability: 0.5,
        resistanceScore: 23,
        evolutionaryFitness: 1.15,
        clinicalRelevance: 'medium',
        emergenceProbability: 0.91,
        timeToEmergence: 1.8
      }
    ],
    
    doubleMutants: [
      {
        id: 'double_001',
        variantName: 'K417N + E484K',
        mutations: [
          { position: 417, wildTypeResidue: 'K', mutantResidue: 'N', mutationType: 'charge_reversal' },
          { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' }
        ],
        mutationCount: 2,
        bindingAffinity: 1.2,
        structuralStability: -2.1,
        resistanceScore: 78,
        evolutionaryFitness: 0.84,
        clinicalRelevance: 'critical',
        emergenceProbability: 0.64,
        timeToEmergence: 6.5
      },
      {
        id: 'double_002',
        variantName: 'E484K + N501Y',
        mutations: [
          { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
          { position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' }
        ],
        mutationCount: 2,
        bindingAffinity: 1.7,
        structuralStability: -0.3,
        resistanceScore: 71,
        evolutionaryFitness: 1.02,
        clinicalRelevance: 'critical',
        emergenceProbability: 0.76,
        timeToEmergence: 4.2
      }
    ],
    
    tripleMutants: [
      {
        id: 'triple_001',
        variantName: 'K417N + E484K + N501Y',
        mutations: [
          { position: 417, wildTypeResidue: 'K', mutantResidue: 'N', mutationType: 'charge_reversal' },
          { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
          { position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' }
        ],
        mutationCount: 3,
        bindingAffinity: 1.4,
        structuralStability: -1.9,
        resistanceScore: 89,
        evolutionaryFitness: 0.95,
        clinicalRelevance: 'critical',
        emergenceProbability: 0.42,
        timeToEmergence: 9.7
      }
    ],
    
    quadrupleMutants: [
      {
        id: 'quad_001',
        variantName: 'K417N + E484K + N501Y + L452R',
        mutations: [
          { position: 417, wildTypeResidue: 'K', mutantResidue: 'N', mutationType: 'charge_reversal' },
          { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
          { position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' },
          { position: 452, wildTypeResidue: 'L', mutantResidue: 'R', mutationType: 'hydrophobic_polar' }
        ],
        mutationCount: 4,
        bindingAffinity: 0.9,
        structuralStability: -2.8,
        resistanceScore: 94,
        evolutionaryFitness: 0.78,
        clinicalRelevance: 'critical',
        emergenceProbability: 0.18,
        timeToEmergence: 18.3
      }
    ],
    
    drugTargets: [
      {
        targetId: 'target_001',
        targetName: 'ACE2 Receptor Binding Domain',
        targetType: 'receptor_binding',
        bindingSiteResidues: [417, 453, 455, 456, 473, 484, 493, 496, 498, 501, 502, 505],
        drugName: 'Neutralizing Antibody BNT162b2',
        nativeAffinity: 0.15,
        resistanceMutations: [
          { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
          { position: 417, wildTypeResidue: 'K', mutantResidue: 'N', mutationType: 'charge_reversal' }
        ],
        foldResistance: 12.4
      },
      {
        targetId: 'target_002',
        targetName: 'Small Molecule Inhibitor Binding Site',
        targetType: 'allosteric_site',
        bindingSiteResidues: [440, 441, 442, 446, 447, 449, 453, 454],
        drugName: 'Antiviral Compound AVI-7288',
        nativeAffinity: 2.3,
        resistanceMutations: [
          { position: 446, wildTypeResidue: 'G', mutantResidue: 'S', mutationType: 'conservative' }
        ],
        foldResistance: 8.7
      }
    ],
    
    resistancePathways: [
      {
        pathwayId: 'pathway_001',
        pathwayName: 'Progressive Antibody Escape',
        startingVariant: 'wild_type',
        intermediateSteps: [
          {
            id: 'step_001',
            variantName: 'E484K',
            mutations: [{ position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' }],
            mutationCount: 1,
            bindingAffinity: 0.7,
            structuralStability: -0.8,
            resistanceScore: 67,
            evolutionaryFitness: 0.89,
            clinicalRelevance: 'critical',
            emergenceProbability: 0.85,
            timeToEmergence: 2.1
          }
        ],
        finalResistantForm: {
          id: 'final_001',
          variantName: 'K417N + E484K + N501Y',
          mutations: [
            { position: 417, wildTypeResidue: 'K', mutantResidue: 'N', mutationType: 'charge_reversal' },
            { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
            { position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' }
          ],
          mutationCount: 3,
          bindingAffinity: 1.4,
          structuralStability: -1.9,
          resistanceScore: 89,
          evolutionaryFitness: 0.95,
          clinicalRelevance: 'critical',
          emergenceProbability: 0.42,
          timeToEmergence: 9.7
        },
        pathwayProbability: 0.73,
        resistanceBarrier: 3,
        clinicalDetectability: 0.91
      }
    ],
    
    combinationTherapies: [
      {
        therapyId: 'combo_001',
        therapyName: 'Multi-Target Antibody Cocktail',
        targetCombination: [
          {
            targetId: 'target_001',
            targetName: 'ACE2 Receptor Binding Domain',
            targetType: 'receptor_binding',
            bindingSiteResidues: [417, 484, 501],
            drugName: 'Neutralizing Antibody BNT162b2',
            nativeAffinity: 0.15,
            resistanceMutations: [],
            foldResistance: 1.0
          },
          {
            targetId: 'target_003',
            targetName: 'Non-overlapping Epitope Site',
            targetType: 'protein_interface',
            bindingSiteResidues: [371, 373, 374, 377, 378],
            drugName: 'Antibody XYZ-452',
            nativeAffinity: 0.08,
            resistanceMutations: [],
            foldResistance: 1.0
          }
        ],
        synergisticEffect: 2.8,
        resistanceBarrier: 6,
        effectiveness: 0.94,
        sideEffectProfile: 'minimal',
        recommendationStrength: 'very_strong'
      }
    ],
    
    evolutionaryLandscape: {
      fitnessScores: [
        {
          mutations: [],
          fitness: 1.0,
          viability: true
        },
        {
          mutations: [{ position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' }],
          fitness: 0.89,
          viability: true
        }
      ],
      fitnesssPeaks: [
        {
          peakId: 'peak_001',
          mutations: [{ position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' }],
          fitness: 1.15,
          accessibility: 0.91
        }
      ],
      evolutionaryTrajectories: [
        {
          startPoint: [],
          endPoint: [
            { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
            { position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' }
          ],
          pathway: [
            [{ position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' }],
            [
              { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
              { position: 501, wildTypeResidue: 'N', mutantResidue: 'Y', mutationType: 'hydrophobic_polar' }
            ]
          ],
          probability: 0.76
        }
      ]
    },
    
    emergentVariants: [
      {
        id: 'emergent_001',
        variantName: 'F486V (Novel)',
        mutations: [{ position: 486, wildTypeResidue: 'F', mutantResidue: 'V', mutationType: 'hydrophobic_polar' }],
        mutationCount: 1,
        bindingAffinity: 0.4,
        structuralStability: -1.1,
        resistanceScore: 82,
        evolutionaryFitness: 0.76,
        clinicalRelevance: 'critical',
        emergenceProbability: 0.34,
        timeToEmergence: 12.8
      }
    ],
    
    resistancePredictions: [
      {
        drugName: 'Neutralizing Antibody BNT162b2',
        resistanceProbability: 0.78,
        timeToResistance: 6.2,
        keyMutations: [
          { position: 484, wildTypeResidue: 'E', mutantResidue: 'K', mutationType: 'charge_reversal' },
          { position: 417, wildTypeResidue: 'K', mutantResidue: 'N', mutationType: 'charge_reversal' }
        ]
      },
      {
        drugName: 'Antiviral Compound AVI-7288',
        resistanceProbability: 0.43,
        timeToResistance: 14.7,
        keyMutations: [
          { position: 446, wildTypeResidue: 'G', mutantResidue: 'S', mutationType: 'conservative' }
        ]
      }
    ],
    
    predictionConfidence: 89.2,
    structuralCoverage: 94.7,
    experimentalValidation: 76.3,
    
    threatAssessment: {
      id: 'threat_assessment_mutation_001',
      pathogenName: 'SARS-CoV-2',
      variantName: 'Novel Strain Alpha-7',
      analysisDate: '2024-12-15T15:30:00Z',
      metrics: {
        mutationCount: {
          value: 2,
          score: 50,
          category: 'high'
        },
        mutationType: {
          transitions: 3,
          transversions: 1,
          score: 50,
          category: 'high'
        },
        distribution: {
          scope: 'regional',
          score: 50,
          geographicCoverage: ['Europe', 'North America', 'Asia']
        },
        humanProximity: {
          environment: 'urban',
          score: 100,
          populationAtRisk: 15000000
        },
        livestockProximity: {
          productionType: 'mixed',
          score: 100,
          animalDensity: 85000
        },
        spilloverRisk: {
          expertScore: 85,
          confidence: 0.92,
          riskFactors: [
            'High transmissibility',
            'Immune evasion potential',
            'Zoonotic reservoir maintenance',
            'Urban environment exposure'
          ]
        }
      },
      totalScore: 435,
      riskLevel: 'high',
      recommendations: [
        'Priority monitoring and intervention',
        'Increase laboratory testing capacity',
        'Deploy rapid response teams',
        'Strengthen surveillance networks',
        'Prepare contingency plans'
      ],
      monitoring: {
        frequency: 'weekly',
        priority: 'high'
      },
      validatedBy: 'Dr. Sarah Chen, PhD - Evolutionary Virology',
      lastUpdated: '2024-12-15T16:00:00Z'
    }
  }
]

// Add mutation template to existing templates
const mutationTemplate: AnalysisTemplate = {
  id: 'template_mutation_engine',
  name: 'Computational Mutation Engine',
  description: 'Systematic mutagenesis and drug resistance prediction through AI-powered evolution forecasting',
  category: 'custom',
  icon: 'Zap',
  estimatedTime: '2-4 hours',
  parameters: [
    {
      id: 'input_method',
      name: 'Input Method',
      description: 'Choose input type for mutation analysis',
      type: 'select',
      required: true,
      options: ['sequence_based', 'structure_guided', 'evolutionary_informed', 'resistance_focused'],
      defaultValue: 'sequence_based'
    },
    {
      id: 'wild_type_sequence',
      name: 'Wild-Type Protein Sequence',
      description: 'Enter the amino acid sequence to analyze (FASTA format)',
      type: 'string',
      required: true,
      defaultValue: 'MKFLILLFNILCLFPVLAADNHGVGPQGASGVDPITFDINSNQTGPAFLTAVEMAGVKYLQVQHGSNVNIHRLVEGNVVIWGQKQASNPRTSPVEPGLFTSRVPMGNVRRQTDNRVSCDAELLMNQQVNMVSSELAVCKTKQMVAVLRDLIPVDQMRLTVNIESNPDFVQGVVQKLPGAQSGAIYMKVEQCSLPPPRVPTVAGGDQISASTTQDHIEMIQSSSLEGIYDKQTAVYCSARWTGRSPGRLPQSYQGLNNLGDTHAAIAYNHTSGSEVTPVVVLFYPLPLPQSPACLMRRIYQFGFSLGFQIDLP'
    },
    {
      id: 'protein_name',
      name: 'Protein Name',
      description: 'Name of the target protein for analysis',
      type: 'string',
      required: true,
      defaultValue: 'SARS-CoV-2 Spike Protein RBD'
    },
    {
      id: 'mutation_strategy',
      name: 'Mutation Strategy',
      description: 'Select mutation generation approach',
      type: 'multiselect',
      required: true,
      options: [
        { value: 'single', label: 'Single Mutations' },
        { value: 'double', label: 'Double Mutations' },
        { value: 'triple', label: 'Triple Mutations' },
        { value: 'quadruple', label: 'Quadruple Mutations' },
        { value: 'combination', label: 'Combinatorial Optimization' }
      ],
      defaultValue: 'single,double,triple'
    },
    {
      id: 'max_mutations',
      name: 'Maximum Mutations',
      description: 'Maximum number of mutations per variant',
      type: 'number',
      required: true,
      min: 1,
      max: 10,
      defaultValue: 4
    },
    {
      id: 'mutation_scope',
      name: 'Mutation Scope',
      description: 'Define which residues to target for mutation',
      type: 'select',
      required: true,
      options: [
        { value: 'random', label: 'Random Positions' },
        { value: 'binding_site', label: 'Binding Site Focus' },
        { value: 'domain_specific', label: 'Functional Domains' },
        { value: 'evolutionary_hotspots', label: 'Evolutionary Hotspots' }
      ],
      defaultValue: 'binding_site'
    },
    {
      id: 'structure_prediction_method',
      name: 'Structure Prediction Method',
      description: 'Choose AI method for 3D structure prediction',
      type: 'select',
      required: true,
      options: [
        { value: 'alphafold', label: 'AlphaFold3' },
        { value: 'rosetta', label: 'Rosetta' },
        { value: 'foldit', label: 'FoldIt AI' },
        { value: 'chimeraX', label: 'ChimeraX' }
      ],
      defaultValue: 'alphafold'
    },
    {
      id: 'docking_algorithm',
      name: 'Molecular Docking Algorithm',
      description: 'Select docking method for binding analysis',
      type: 'select',
      required: true,
      options: [
        { value: 'autodock', label: 'AutoDock' },
        { value: 'vina', label: 'AutoDock Vina' },
        { value: 'glide', label: 'Glide' },
        { value: 'gold', label: 'GOLD' }
      ],
      defaultValue: 'vina'
    },
    {
      id: 'binding_score_metric',
      name: 'Binding Score Metric',
      description: 'Choose scoring function for binding affinity',
      type: 'select',
      required: true,
      options: [
        { value: 'free_energy', label: 'Free Energy (ΔG)' },
        { value: 'ki_prediction', label: 'Ki Prediction' },
        { value: 'ic50_estimation', label: 'IC50 Estimation' },
        { value: 'relative_affinity', label: 'Relative Affinity' }
      ],
      defaultValue: 'free_energy'
    },
    {
      id: 'evolutionary_pressure',
      name: 'Evolutionary Pressure',
      description: 'Model selection pressure environment',
      type: 'select',
      required: true,
      options: [
        { value: 'low', label: 'Low Pressure (Natural Evolution)' },
        { value: 'medium', label: 'Medium Pressure (Endemic)' },
        { value: 'high', label: 'High Pressure (Drug Treatment)' },
        { value: 'pandemic_conditions', label: 'Pandemic Conditions' }
      ],
      defaultValue: 'high'
    },
    {
      id: 'target_receptor',
      name: 'Target Receptor/Drug',
      description: 'Define binding target for resistance analysis',
      type: 'string',
      required: false,
      defaultValue: 'ACE2 Receptor'
    },
    {
      id: 'binding_site_residues',
      name: 'Binding Site Residues',
      description: 'Comma-separated list of critical binding residues',
      type: 'string',
      required: false,
      defaultValue: '417,453,455,456,473,484,493,496,498,501,502,505'
    },
    {
      id: 'include_stability_analysis',
      name: 'Include Stability Analysis',
      description: 'Perform protein stability predictions for mutants',
      type: 'boolean',
      required: false,
      defaultValue: true
    },
    {
      id: 'generate_escape_maps',
      name: 'Generate Escape Maps',
      description: 'Create resistance and escape pathway visualizations',
      type: 'boolean',
      required: false,
      defaultValue: true
    },
    {
      id: 'combination_therapy_design',
      name: 'Combination Therapy Design',
      description: 'Optimize multi-target treatment strategies',
      type: 'boolean',
      required: false,
      defaultValue: true
    }
  ]
}

// Threat Score Assessment Interfaces
export interface ThreatScoreMetrics {
  mutationCount: {
    value: number
    score: number
    category: 'critical' | 'high' | 'medium' | 'low'
  }
  mutationType: {
    transitions: number
    transversions: number
    score: number
    category: 'critical' | 'high' | 'medium' | 'low'
  }
  distribution: {
    scope: 'common' | 'regional' | 'niche' | 'rare'
    score: number
    geographicCoverage: string[]
  }
  humanProximity: {
    environment: 'urban' | 'suburban' | 'rural' | 'remote'
    score: number
    populationAtRisk: number
  }
  livestockProximity: {
    productionType: 'mixed' | 'free_range' | 'cafo' | 'remote'
    score: number
    animalDensity: number
  }
  spilloverRisk: {
    expertScore: number
    confidence: number
    riskFactors: string[]
  }
}

export interface ThreatAssessment {
  id: string
  pathogenName: string
  variantName?: string
  analysisDate: string
  metrics: ThreatScoreMetrics
  totalScore: number
  riskLevel: 'critical' | 'high' | 'medium' | 'low' | 'minimal'
  recommendations: string[]
  monitoring: {
    frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly'
    priority: 'immediate' | 'high' | 'standard' | 'routine'
  }
  validatedBy?: string
  lastUpdated: string
}

// Threat Score Calculation Functions
export const calculateMutationScore = (mutationCount: number): { score: number; category: 'critical' | 'high' | 'medium' | 'low' } => {
  if (mutationCount === 1) return { score: 100, category: 'critical' }
  if (mutationCount === 2) return { score: 50, category: 'high' }
  if (mutationCount === 3) return { score: 25, category: 'medium' }
  return { score: 5, category: 'low' }
}

export const calculateMutationTypeScore = (transitions: number, transversions: number): { score: number; category: 'critical' | 'high' | 'medium' | 'low' } => {
  if (transitions > 0 && transversions === 0) return { score: 100, category: 'critical' }
  if (transitions > 0 && transversions > 0) return { score: 50, category: 'high' }
  if (transitions === 0 && transversions > 0) return { score: 25, category: 'medium' }
  return { score: 5, category: 'low' }
}

export const calculateDistributionScore = (scope: 'common' | 'regional' | 'niche' | 'rare'): number => {
  switch (scope) {
    case 'common': return 100
    case 'regional': return 50
    case 'niche': return 25
    case 'rare': return 5
    default: return 5
  }
}

export const calculateHumanProximityScore = (environment: 'urban' | 'suburban' | 'rural' | 'remote'): number => {
  switch (environment) {
    case 'urban': return 100
    case 'suburban': return 75
    case 'rural': return 50
    case 'remote': return 15
    default: return 15
  }
}

export const calculateLivestockProximityScore = (productionType: 'mixed' | 'free_range' | 'cafo' | 'remote'): number => {
  switch (productionType) {
    case 'mixed': return 100
    case 'free_range': return 75
    case 'cafo': return 25
    case 'remote': return 15
    default: return 15
  }
}

export const calculateTotalThreatScore = (metrics: ThreatScoreMetrics): number => {
  return (
    metrics.mutationCount.score +
    metrics.mutationType.score +
    metrics.distribution.score +
    metrics.humanProximity.score +
    metrics.livestockProximity.score +
    metrics.spilloverRisk.expertScore
  )
}

export const classifyRiskLevel = (totalScore: number): 'critical' | 'high' | 'medium' | 'low' | 'minimal' => {
  if (totalScore >= 500) return 'critical'
  if (totalScore >= 300) return 'high'
  if (totalScore >= 150) return 'medium'
  if (totalScore >= 50) return 'low'
  return 'minimal'
}

export const generateThreatRecommendations = (riskLevel: 'critical' | 'high' | 'medium' | 'low' | 'minimal'): string[] => {
  switch (riskLevel) {
    case 'critical':
      return [
        'Immediate containment protocols required',
        'Activate emergency response teams',
        'Implement travel restrictions',
        'Enhance surveillance in affected areas',
        'Coordinate with international health authorities'
      ]
    case 'high':
      return [
        'Priority monitoring and intervention',
        'Increase laboratory testing capacity',
        'Deploy rapid response teams',
        'Strengthen surveillance networks',
        'Prepare contingency plans'
      ]
    case 'medium':
      return [
        'Enhanced surveillance recommended',
        'Monitor population at risk',
        'Review prevention measures',
        'Coordinate with local health authorities',
        'Update risk communication'
      ]
    case 'low':
      return [
        'Standard monitoring protocols',
        'Routine surveillance maintenance',
        'Regular risk assessment updates',
        'Community health education',
        'Preventive measure reinforcement'
      ]
    case 'minimal':
      return [
        'Routine surveillance sufficient',
        'Standard prevention measures',
        'Regular data collection',
        'Community awareness programs',
        'Periodic risk reassessment'
      ]
  }
}

export const getMonitoringFrequency = (riskLevel: 'critical' | 'high' | 'medium' | 'low' | 'minimal'): { frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly'; priority: 'immediate' | 'high' | 'standard' | 'routine' } => {
  switch (riskLevel) {
    case 'critical':
      return { frequency: 'daily', priority: 'immediate' }
    case 'high':
      return { frequency: 'weekly', priority: 'high' }
    case 'medium':
      return { frequency: 'weekly', priority: 'standard' }
    case 'low':
      return { frequency: 'monthly', priority: 'standard' }
    case 'minimal':
      return { frequency: 'quarterly', priority: 'routine' }
  }
}

// Detailed Analysis Result Interface
export interface DetailedAnalysisResult {
  id: string
  jobId: string
  analysisType: 'fasttrack_id' | 'phylogeny' | 'variants' | 'resistance' | 'outbreak'
  status: 'completed' | 'partial' | 'failed'
  completedAt: string
  processingTime: number
  
  // Overview data
  summary: {
    primaryFindings: string[]
    confidence: number
    riskLevel: 'low' | 'medium' | 'high' | 'critical'
    pathogensDetected: number
    totalSequences: number
    processedSequences: number
    qualityMetrics: {
      averageLength: number
      coverageDepth: number
      qualityScore: number
    }
  }
  
  // Analysis-specific results
  fastTrackResults?: {
    pathogenIdentification: {
      species: string
      confidence: number
      alternativeMatches: Array<{species: string, confidence: number}>
      taxonomyId: string
    }
    sequenceMetrics: {
      totalSequences: number
      qualityPassed: number
      averageLength: number
      coverageDepth: number
    }
  }
  
  phylogeneticResults?: {
    treeData: {
      newickFormat: string
      nodeCount: number
      cladeAnalysis: Array<{cladeId: string, size: number, characteristics: string[]}>
    }
    evolutionaryInsights: {
      divergenceTime: number
      mutationRate: number
      phylogeneticDistance: number
    }
  }
  
  variantResults?: {
    variantCalls: Array<{
      position: number
      reference: string
      alternative: string
      frequency: number
      impact: 'low' | 'moderate' | 'high' | 'critical'
      functionalAnnotation: string
      geneAffected?: string
    }>
    genomeAnnotation: {
      totalVariants: number
      highImpactVariants: number
      proteinChanges: number
    }
  }
  
  resistanceResults?: {
    resistanceGenes: Array<{
      gene: string
      drugClass: string
      confidence: number
      mechanism: string
    }>
    drugSusceptibility: Array<{
      drug: string
      prediction: 'susceptible' | 'intermediate' | 'resistant'
      confidence: number
    }>
  }
  
  // Visualization data
  chartData: {
    speciesDistribution?: Array<{name: string, value: number, color: string}>
    qualityMetrics?: Array<{metric: string, value: number, threshold: number}>
    coverageData?: Array<{position: number, coverage: number}>
    variantFrequency?: Array<{position: number, frequency: number, impact: string}>
    phylogeneticNodes?: Array<{id: string, x: number, y: number, bootstrap: number}>
  }
  
  // Files and exports
  files: Array<{
    id: string
    name: string
    type: 'report' | 'data' | 'visualization' | 'raw'
    format: 'pdf' | 'csv' | 'json' | 'fasta' | 'vcf' | 'png' | 'svg'
    size: number
    url: string
    description: string
  }>
  
  // Smart insights
  insights: SmartInsight[]
  
  // Collaboration
  annotations: ResultAnnotation[]
  shareLink?: string
  collaborators: Array<{userId: string, userName: string, role: 'viewer' | 'commenter' | 'editor'}>
}

// Mock Detailed Results Data
export const mockDetailedResults: DetailedAnalysisResult[] = [
  {
    id: 'result_001',
    jobId: 'job_003',
    analysisType: 'resistance',
    status: 'completed',
    completedAt: '2024-12-15T13:45:00Z',
    processingTime: 1800, // 30 minutes
    
    summary: {
      primaryFindings: [
        'E. coli with multiple resistance markers detected',
        'High-confidence resistance to β-lactam antibiotics',
        'Novel resistance mechanism identified'
      ],
      confidence: 0.94,
      riskLevel: 'high',
      pathogensDetected: 3,
      totalSequences: 156,
      processedSequences: 152,
      qualityMetrics: {
        averageLength: 4876543,
        coverageDepth: 45.2,
        qualityScore: 38.7
      }
    },
    
    resistanceResults: {
      resistanceGenes: [
        {
          gene: 'blaCTX-M-15',
          drugClass: 'β-lactam',
          confidence: 0.96,
          mechanism: 'β-lactamase production'
        },
        {
          gene: 'aac(3)-IV',
          drugClass: 'aminoglycoside',
          confidence: 0.89,
          mechanism: 'aminoglycoside acetyltransferase'
        }
      ],
      drugSusceptibility: [
        {
          drug: 'ampicillin',
          prediction: 'resistant',
          confidence: 0.97
        },
        {
          drug: 'ciprofloxacin',
          prediction: 'susceptible',
          confidence: 0.85
        }
      ]
    },
    
    chartData: {
      speciesDistribution: [
        {name: 'E. coli', value: 78, color: '#3b82f6'},
        {name: 'K. pneumoniae', value: 15, color: '#f59e0b'},
        {name: 'Other', value: 7, color: '#6b7280'}
      ],
      qualityMetrics: [
        {metric: 'Coverage', value: 45.2, threshold: 30},
        {metric: 'Quality', value: 38.7, threshold: 35}
      ]
    },
    
    files: [
      {
        id: 'resistance_report_001',
        name: 'resistance_analysis_report.pdf',
        type: 'report',
        format: 'pdf',
        size: 1024000,
        url: '/results/result_001/report.pdf',
        description: 'Comprehensive resistance analysis report'
      },
      {
        id: 'resistance_data_001',
        name: 'resistance_genes.csv',
        type: 'data',
        format: 'csv',
        size: 45600,
        url: '/results/result_001/genes.csv',
        description: 'Detected resistance genes and mechanisms'
      }
    ],
    
    insights: [
      {
        id: 'insight_001',
        type: 'recommendation',
        severity: 'high',
        title: 'Multiple Drug Resistance Detected',
        content: 'This isolate shows resistance to multiple antibiotic classes, suggesting potential treatment challenges.',
        actionableSteps: [
          'Consider alternative antibiotic therapy',
          'Implement enhanced infection control measures',
          'Monitor for further resistance development'
        ],
        confidence: 0.92,
        sources: ['AMR database', 'Clinical guidelines'],
        timestamp: '2024-12-15T13:45:00Z'
      }
    ],
    
    annotations: [],
    collaborators: [
      {userId: 'user_1', userName: 'Dr. John Doe', role: 'editor'}
    ]
  },
  {
    id: 'result_phylo_001',
    jobId: 'job_phylo_001',
    analysisType: 'phylogeny',
    status: 'completed',
    completedAt: '2024-12-15T15:30:00Z',
    processingTime: 2400,
    
    summary: {
      primaryFindings: [
        'SARS-CoV-2 phylogenetic analysis completed',
        '3 novel strains detected with high confidence',
        'Cross-species transmission events identified'
      ],
      confidence: 0.94,
      riskLevel: 'medium',
      pathogensDetected: 1,
      totalSequences: 487,
      processedSequences: 487,
      qualityMetrics: {
        averageLength: 29903,
        coverageDepth: 120.4,
        qualityScore: 41.2
      }
    },
    
    chartData: {
      speciesDistribution: [
        {name: 'SARS-CoV-2', value: 100, color: '#3b82f6'}
      ]
    },
    
    files: [
      {
        id: 'phylo_file_001',
        name: 'phylogenetic_tree.svg',
        type: 'visualization',
        format: 'svg',
        size: 256000,
        url: '/results/phylo_result_001/tree.svg',
        description: 'Interactive phylogenetic tree'
      }
    ],
    
    insights: [],
    annotations: [],
    shareLink: '',
    collaborators: []
  },
  {
    id: 'result_protein_001',
    jobId: 'job_protein_001',
    analysisType: 'variants',
    status: 'completed',
    completedAt: '2024-12-15T16:45:00Z',
    processingTime: 1410, // 23.5 minutes
    
    summary: {
      primaryFindings: [
        'High-confidence protein structure prediction completed',
        'Critical binding sites identified for drug targeting',
        'Novel structural variants detected with therapeutic implications'
      ],
      confidence: 0.87,
      riskLevel: 'low',
      pathogensDetected: 1,
      totalSequences: 1,
      processedSequences: 1,
      qualityMetrics: {
        averageLength: 357,
        coverageDepth: 100.0,
        qualityScore: 42.1
      }
    },
    
    chartData: {
      qualityMetrics: [
        {metric: 'Global Confidence', value: 87.4, threshold: 70},
        {metric: 'Local Confidence', value: 91.2, threshold: 80},
        {metric: 'Ramachandran Favored', value: 94.8, threshold: 90}
      ]
    },
    
    files: [
      {
        id: 'protein_file_001',
        name: 'protein_structure_analysis.pdf',
        type: 'report',
        format: 'pdf',
        size: 1024000,
        url: '/results/protein_001/report.pdf',
        description: 'Comprehensive protein structure analysis report'
      }
    ],
    
    insights: [
      {
        id: 'insight_protein_001',
        type: 'trend',
        severity: 'medium',
        title: 'High Druggability Score Detected',
        content: 'The identified binding sites show high potential for drug development with favorable binding characteristics.',
        actionableSteps: [
          'Prioritize for drug discovery pipeline',
          'Conduct molecular docking studies',
          'Validate binding sites experimentally'
        ],
        confidence: 0.91,
        sources: ['DrugBank', 'ChEMBL', 'Therapeutic Target Database'],
        timestamp: '2024-12-15T16:45:00Z'
      }
    ],
    
    annotations: [],
    collaborators: [
      {userId: 'user_1', userName: 'Dr. John Doe', role: 'editor'}
    ]
  },
  {
    id: 'result_mutation_001',
    jobId: 'job_mutation_001',
    analysisType: 'variants',
    status: 'completed',
    completedAt: '2024-12-15T17:30:00Z',
    processingTime: 127.3,
    
    summary: {
      primaryFindings: [
        'Systematic mutation analysis completed for SARS-CoV-2 Spike protein',
        '7,854 variants analyzed with high-throughput screening',
        'Critical drug resistance pathways identified'
      ],
      confidence: 0.89,
      riskLevel: 'high',
      pathogensDetected: 1,
      totalSequences: 1,
      processedSequences: 1,
      qualityMetrics: {
        averageLength: 357,
        coverageDepth: 100.0,
        qualityScore: 42.1
      }
    },
    
    chartData: {
      qualityMetrics: [
        {metric: 'Prediction Confidence', value: 89.2, threshold: 80},
        {metric: 'Structural Coverage', value: 94.7, threshold: 90},
        {metric: 'Experimental Validation', value: 76.3, threshold: 70}
      ]
    },
    
    files: [
      {
        id: 'mutation_file_001',
        name: 'mutation_analysis_report.pdf',
        type: 'report',
        format: 'pdf',
        size: 2048000,
        url: '/results/mutation_001/report.pdf',
        description: 'Comprehensive mutation engine analysis report'
      }
    ],
    
    insights: [
      {
        id: 'insight_mutation_001',
        type: 'recommendation',
        severity: 'high',
        title: 'Critical Resistance Mutations Identified',
        content: 'Multiple escape pathways detected that could lead to treatment resistance within 6 months.',
        actionableSteps: [
          'Implement combination therapy strategies',
          'Monitor for emergence of identified variants',
          'Develop next-generation therapeutics'
        ],
        confidence: 0.88,
        sources: ['Clinical trial data', 'Resistance databases', 'Structural modeling'],
        timestamp: '2024-12-15T17:30:00Z'
      }
    ],
    
    annotations: [],
    collaborators: [
      {userId: 'user_1', userName: 'Dr. John Doe', role: 'editor'}
    ]
  }
]

// User Profile Interface for detailed user settings and preferences
export interface UserProfile {
  id: string
  email: string
  name: string
  avatar?: string
  memberSince: string
  profileCompleteness: number
  
  professionalIdentity: {
    firstName: string
    lastName: string
    professionalTitle: string
    verificationStatus: 'verified' | 'pending' | 'rejected' | 'unverified'
    credentials: string[]
    orcidId?: string
  }
  
  organization: {
    name: string
    type: string
    role: string
    department: string
    country: string
    region: string
    startDate: string
    website?: string
    verificationStatus: 'verified' | 'pending' | 'rejected' | 'unverified'
  }
  
  contact: {
    phone?: string
    website?: string
    linkedIn?: string
    orcid?: string
  }
  
  research: {
    primaryAreas: string[]
    pathogenInterests: string[]
    analysisTypes: string[]
    bioinformaticsExperience: string
    dataVolume: string
    currentTools: string[]
    preferredFormats: string[]
    collaborationNeeds: boolean
    publicationIntent: boolean
  }
  
  notifications: {
    email: {
      analysisComplete: boolean
      criticalAlerts: boolean
      weeklyDigest: boolean
      collaborationInvites: boolean
      systemUpdates: boolean
    }
    inApp: {
      realTimeUpdates: boolean
      desktopNotifications: boolean
      soundAlerts: boolean
    }
    sms: {
      criticalAlertsOnly: boolean
      phoneNumber?: string
      emergencyOnly: boolean
    }
  }
  
  privacy: {
    profileVisibility: 'public' | 'organization' | 'private'
    allowDataSharing: boolean
    analyticsOptIn: boolean
    allowCollaboration: boolean
  }
  
  security: {
    twoFactorEnabled: boolean
    passwordLastChanged: string
    lastLoginAt: string
    dataClassification: string
    complianceFlags: string[]
    trustedDevices: Array<{
      id: string
      name: string
      type: 'desktop' | 'mobile' | 'tablet'
      os: string
      browser: string
      lastAccessed: string
      location: string
      current: boolean
    }>
    loginHistory: Array<{
      id: string
      timestamp: string
      location: string
      device: string
      success: boolean
    }>
  }
  
  usage: {
    currentPeriod: {
      storage: {
        used: string
        limit: string
        percentage: number
      }
      compute: {
        used: string
        limit: string
        percentage: number
      }
      apiCalls: {
        used: number
        limit: number
        percentage: number
      }
      collaborators: {
        used: number
        limit: number
      }
    }
    topAnalysisTypes: Array<{
      name: string
      count: number
      percentage: number
    }>
    historical: Array<{
      date: string
      analyses: number
      storage: number
      compute: number
    }>
  }
  
  preferences: {
    theme: 'light' | 'dark' | 'auto'
    defaultAnalysisType: string
    autoSaveInterval: number
    resultRetentionDays: number
    collaborationDefaults: {
      allowComments: boolean
      allowEditing: boolean
      requireApproval: boolean
    }
  }
  
  statistics: {
    totalAnalyses: number
    analysesThisMonth: number
    datasetsUploaded: number
    collaborations: number
    publicationsShared: number
    timeSpentHours: number
  }
  
  achievements: Array<{
    id: string
    title: string
    description: string
    icon: string
    unlockedAt: string
    rarity: 'common' | 'rare' | 'epic' | 'legendary'
  }>
  
  subscription: {
    plan: 'trial' | 'basic' | 'professional' | 'enterprise'
    status: 'active' | 'cancelled' | 'expired'
    billingCycle: 'monthly' | 'annual'
    nextBillingDate: string
    usageQuotas: {
      analysesPerMonth: number
      analysesUsed: number
      storageGB: number
      storageUsed: number
      collaborators: number
      collaboratorsUsed: number
    }
  }
  
  apiAccess: {
    enabled: boolean
    apiKey?: string
    rateLimit: number
    lastUsed?: string
    totalRequests: number
  }
  
  createdAt: string
  updatedAt: string
}

// Mock User Profile Data
export const mockUserProfile: UserProfile = {
  id: 'user_1',
  email: 'dr.sarah.chen@university.edu',
  name: 'Dr. Sarah Chen',
  avatar: '/avatars/sarah-chen.jpg',
  memberSince: '2023-01-15T10:00:00Z',
  profileCompleteness: 87,
  
  professionalIdentity: {
    firstName: 'Sarah',
    lastName: 'Chen',
    professionalTitle: 'Senior Research Scientist',
    verificationStatus: 'verified',
    credentials: ['PhD in Computational Biology', 'MSc in Bioinformatics', 'Certified Bioinformatics Specialist'],
    orcidId: '0000-0000-0000-0000'
  },
  
  organization: {
    name: 'Stanford University School of Medicine',
    type: 'Academic Institution',
    role: 'Principal Investigator',
    department: 'Infectious Diseases Division',
    country: 'United States',
    region: 'North America',
    startDate: '2020-09-01T00:00:00Z',
    website: 'https://med.stanford.edu',
    verificationStatus: 'verified'
  },
  
  contact: {
    phone: '+1 (650) 555-0123',
    website: 'https://profiles.stanford.edu/sarah-chen',
    linkedIn: 'https://linkedin.com/in/sarahchen-virology',
    orcid: '0000-0000-0000-0000'
  },
  
  research: {
    primaryAreas: ['Computational Virology', 'Pathogen Genomics', 'Antimicrobial Resistance'],
    pathogenInterests: ['SARS-CoV-2', 'Influenza', 'E. coli', 'MRSA'],
    analysisTypes: ['Phylogenetic Analysis', 'Variant Calling', 'Resistance Profiling'],
    bioinformaticsExperience: 'Expert (8+ years)',
    dataVolume: 'Large (>100GB/month)',
    currentTools: ['Python', 'R', 'BLAST', 'MEGA', 'IQ-TREE'],
    preferredFormats: ['FASTA', 'FASTQ', 'VCF', 'GenBank'],
    collaborationNeeds: true,
    publicationIntent: true
  },
  
  notifications: {
    email: {
      analysisComplete: true,
      criticalAlerts: true,
      weeklyDigest: true,
      collaborationInvites: true,
      systemUpdates: false
    },
    inApp: {
      realTimeUpdates: true,
      desktopNotifications: true,
      soundAlerts: false
    },
    sms: {
      criticalAlertsOnly: true,
      phoneNumber: '+1 (650) 555-0123',
      emergencyOnly: false
    }
  },
  
  privacy: {
    profileVisibility: 'organization',
    allowDataSharing: true,
    analyticsOptIn: true,
    allowCollaboration: true
  },
  
  security: {
    twoFactorEnabled: true,
    passwordLastChanged: '2024-11-15T10:30:00Z',
    lastLoginAt: '2024-12-15T09:15:00Z',
    dataClassification: 'Sensitive',
    complianceFlags: ['HIPAA', 'GDPR', 'SOC2'],
    trustedDevices: [
      {
        id: 'device_1',
        name: 'MacBook Pro (2023)',
        type: 'desktop',
        os: 'macOS 14.1',
        browser: 'Chrome 119.0',
        lastAccessed: '2024-12-15T09:15:00Z',
        location: 'Stanford, CA',
        current: true
      },
      {
        id: 'device_2',
        name: 'iPhone 15 Pro',
        type: 'mobile',
        os: 'iOS 17.1',
        browser: 'Safari Mobile',
        lastAccessed: '2024-12-14T18:30:00Z',
        location: 'Stanford, CA',
        current: false
      }
    ],
    loginHistory: [
      {
        id: 'login_1',
        timestamp: '2024-12-15T09:15:00Z',
        location: 'Stanford, CA',
        device: 'MacBook Pro',
        success: true
      },
      {
        id: 'login_2',
        timestamp: '2024-12-14T18:30:00Z',
        location: 'Stanford, CA',
        device: 'iPhone 15 Pro',
        success: true
      }
    ]
  },
  
  usage: {
    currentPeriod: {
      storage: {
        used: '34.7 GB',
        limit: '100 GB',
        percentage: 34.7
      },
      compute: {
        used: '147 hours',
        limit: '500 hours',
        percentage: 29.4
      },
      apiCalls: {
        used: 2847,
        limit: 10000,
        percentage: 28.47
      },
      collaborators: {
        used: 12,
        limit: 50
      }
    },
    topAnalysisTypes: [
      { name: 'Phylogenetic Analysis', count: 89, percentage: 36 },
      { name: 'Variant Calling', count: 76, percentage: 31 },
      { name: 'Resistance Profiling', count: 45, percentage: 18 },
      { name: 'Quality Control', count: 37, percentage: 15 }
    ],
    historical: [
      { date: '2024-11', analyses: 18, storage: 32.1, compute: 142 },
      { date: '2024-10', analyses: 22, storage: 29.8, compute: 156 },
      { date: '2024-09', analyses: 19, storage: 27.3, compute: 134 },
      { date: '2024-08', analyses: 25, storage: 31.2, compute: 178 }
    ]
  },
  
  preferences: {
    theme: 'light',
    defaultAnalysisType: 'phylogenetic_analysis',
    autoSaveInterval: 300, // 5 minutes
    resultRetentionDays: 365,
    collaborationDefaults: {
      allowComments: true,
      allowEditing: false,
      requireApproval: true
    }
  },
  
  statistics: {
    totalAnalyses: 247,
    analysesThisMonth: 18,
    datasetsUploaded: 89,
    collaborations: 23,
    publicationsShared: 12,
    timeSpentHours: 342
  },
  
  achievements: [
    {
      id: 'ach_001',
      title: 'First Analysis',
      description: 'Completed your first pathogen analysis',
      icon: 'trophy',
      unlockedAt: '2023-01-15T14:30:00Z',
      rarity: 'common'
    },
    {
      id: 'ach_002',
      title: 'Power User',
      description: 'Completed 100+ analyses',
      icon: 'zap',
      unlockedAt: '2024-06-22T11:45:00Z',
      rarity: 'rare'
    },
    {
      id: 'ach_003',
      title: 'Collaboration Champion',
      description: 'Shared results with 20+ collaborators',
      icon: 'users',
      unlockedAt: '2024-09-18T16:20:00Z',
      rarity: 'epic'
    }
  ],
  
  subscription: {
    plan: 'professional',
    status: 'active',
    billingCycle: 'annual',
    nextBillingDate: '2025-01-15T00:00:00Z',
    usageQuotas: {
      analysesPerMonth: 500,
      analysesUsed: 18,
      storageGB: 100,
      storageUsed: 34.7,
      collaborators: 50,
      collaboratorsUsed: 12
    }
  },
  
  apiAccess: {
    enabled: true,
    apiKey: 'sk-proj-abc123...',
    rateLimit: 1000,
    lastUsed: '2024-12-14T15:22:00Z',
    totalRequests: 2847
  },
  
  createdAt: '2023-01-15T10:00:00Z',
  updatedAt: '2024-12-15T09:15:00Z'
}