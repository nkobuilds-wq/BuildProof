// ==========================================
// BuildProof Demo Data
// ==========================================

import type { 
  Workspace, 
  Project, 
  ProjectStage, 
  Decision, 
  Variation, 
  PaymentMilestone, 
  SiteReport,
  Profile,
  WorkspaceMember,
  ProjectMember,
  EvidenceFile
} from '@/types';

// ==========================================
// Demo User/Profile
// ==========================================
export const demoProfile: Profile = {
  id: 'user-001',
  full_name: 'Kwame Asante',
  email: 'kwame@nko-builds.com',
  phone: '+233 20 123 4567',
  country: 'Ghana',
  created_at: '2026-01-15T08:00:00Z',
  updated_at: '2026-04-15T08:00:00Z',
};

// ==========================================
// Demo Workspace
// ==========================================
export const demoWorkspace: Workspace = {
  id: 'ws-001',
  name: 'Nko Builds Demo Workspace',
  industry: 'Construction',
  country: 'Ghana',
  default_currency: 'GHS',
  logo_url: undefined,
  owner_id: 'user-001',
  created_at: '2026-01-15T08:00:00Z',
  updated_at: '2026-04-15T08:00:00Z',
};

export const demoWorkspaceMembers: WorkspaceMember[] = [
  {
    id: 'wm-001',
    workspace_id: 'ws-001',
    user_id: 'user-001',
    role: 'owner',
    status: 'active',
    created_at: '2026-01-15T08:00:00Z',
    profile: demoProfile,
  },
];

// ==========================================
// Demo Project
// ==========================================
export const demoProject: Project = {
  id: 'proj-001',
  workspace_id: 'ws-001',
  project_code: 'BP-DEMO-001',
  name: 'East Legon Residence',
  project_type: 'Residential Construction',
  location: 'East Legon, Accra, Ghana',
  client_name: 'Demo Client',
  client_email: 'client@example.com',
  description: 'Two-storey residential project used as a BuildProof demo project.',
  currency: 'GHS',
  contract_sum: 850000,
  start_date: '2026-01-15',
  planned_completion_date: '2026-12-15',
  current_stage_id: 'stage-007',
  status: 'active',
  health_score: 72,
  created_by: 'user-001',
  created_at: '2026-01-15T08:00:00Z',
  updated_at: '2026-04-29T08:00:00Z',
};

export const demoProjectMembers: ProjectMember[] = [
  {
    id: 'pm-001',
    project_id: 'proj-001',
    user_id: 'user-001',
    name: 'Kwame Asante',
    email: 'kwame@nko-builds.com',
    project_role: 'project_manager',
    can_approve: true,
    status: 'active',
    created_at: '2026-01-15T08:00:00Z',
  },
  {
    id: 'pm-002',
    project_id: 'proj-001',
    name: 'Demo Client',
    email: 'client@example.com',
    project_role: 'client',
    can_approve: true,
    status: 'active',
    created_at: '2026-01-15T08:00:00Z',
  },
];

// ==========================================
// Demo Stages
// ==========================================
export const demoStages: ProjectStage[] = [
  { id: 'stage-001', project_id: 'proj-001', name: 'Client Brief', sort_order: 1, status: 'completed', actual_start: '2026-01-15', actual_end: '2026-01-22', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-01-22T08:00:00Z' },
  { id: 'stage-002', project_id: 'proj-001', name: 'Concept Design', sort_order: 2, status: 'completed', actual_start: '2026-01-23', actual_end: '2026-02-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-02-15T08:00:00Z' },
  { id: 'stage-003', project_id: 'proj-001', name: 'Building Permit / Regulatory Approval', sort_order: 3, status: 'completed', actual_start: '2026-02-16', actual_end: '2026-03-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-15T08:00:00Z' },
  { id: 'stage-004', project_id: 'proj-001', name: 'Tender / Contractor Selection', sort_order: 4, status: 'completed', actual_start: '2026-03-16', actual_end: '2026-03-31', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-31T08:00:00Z' },
  { id: 'stage-005', project_id: 'proj-001', name: 'Site Mobilisation', sort_order: 5, status: 'completed', actual_start: '2026-04-01', actual_end: '2026-04-07', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-04-07T08:00:00Z' },
  { id: 'stage-006', project_id: 'proj-001', name: 'Substructure', sort_order: 6, status: 'completed', actual_start: '2026-04-08', actual_end: '2026-04-28', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-04-28T08:00:00Z' },
  { id: 'stage-007', project_id: 'proj-001', name: 'Superstructure', sort_order: 7, status: 'in_progress', planned_start: '2026-04-29', planned_end: '2026-06-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-04-29T08:00:00Z' },
  { id: 'stage-008', project_id: 'proj-001', name: 'Roofing', sort_order: 8, status: 'not_started', planned_start: '2026-06-16', planned_end: '2026-07-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-01-15T08:00:00Z' },
  { id: 'stage-009', project_id: 'proj-001', name: 'MEP First Fix', sort_order: 9, status: 'not_started', planned_start: '2026-07-16', planned_end: '2026-08-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-01-15T08:00:00Z' },
  { id: 'stage-010', project_id: 'proj-001', name: 'Finishes', sort_order: 10, status: 'not_started', planned_start: '2026-08-16', planned_end: '2026-10-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-01-15T08:00:00Z' },
  { id: 'stage-011', project_id: 'proj-001', name: 'External Works', sort_order: 11, status: 'not_started', planned_start: '2026-10-16', planned_end: '2026-11-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-01-15T08:00:00Z' },
  { id: 'stage-012', project_id: 'proj-001', name: 'Snagging', sort_order: 12, status: 'not_started', planned_start: '2026-11-16', planned_end: '2026-12-01', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-01-15T08:00:00Z' },
  { id: 'stage-013', project_id: 'proj-001', name: 'Handover', sort_order: 13, status: 'not_started', planned_start: '2026-12-02', planned_end: '2026-12-15', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-01-15T08:00:00Z' },
];

// ==========================================
// Demo Decisions
// ==========================================
export const demoDecisions: Decision[] = [
  {
    id: 'dec-001',
    project_id: 'proj-001',
    stage_id: 'stage-010',
    ref_no: 'DR-0001',
    title: 'Approve marble tile option for guest washroom',
    category: 'Finishes',
    decision_required: 'Client to approve Option B white marble tile for guest washroom walls and floor.',
    recommended_option: 'Option B — White marble tile, 600x1200mm',
    cost_impact: 8500,
    time_impact_days: 3,
    due_date: '2026-05-05',
    priority: 'high',
    status: 'pending',
    requested_by: 'user-001',
    approver_email: 'client@example.com',
    created_at: '2026-04-25T08:00:00Z',
    updated_at: '2026-04-25T08:00:00Z',
    options: [
      { id: 'opt-001', decision_id: 'dec-001', label: 'Option A — Standard ceramic tile', description: '600x600mm ceramic wall and floor tile', cost_impact: 0, time_impact_days: 0, is_recommended: false, sort_order: 1, created_at: '2026-04-25T08:00:00Z' },
      { id: 'opt-002', decision_id: 'dec-001', label: 'Option B — White marble tile', description: '600x1200mm white marble-effect porcelain tile', cost_impact: 8500, time_impact_days: 3, is_recommended: true, sort_order: 2, created_at: '2026-04-25T08:00:00Z' },
      { id: 'opt-003', decision_id: 'dec-001', label: 'Option C — Natural stone', description: '600x1200mm honed Nigerian granite', cost_impact: 15000, time_impact_days: 7, is_recommended: false, sort_order: 3, created_at: '2026-04-25T08:00:00Z' },
    ],
  },
  {
    id: 'dec-002',
    project_id: 'proj-001',
    stage_id: 'stage-009',
    ref_no: 'DR-0002',
    title: 'Confirm kitchen island cooker and extractor hood position',
    category: 'Interior / MEP Coordination',
    decision_required: 'Confirm the cooker/hob remains on the island with ceiling-suspended cylindrical extractor hood above.',
    recommended_option: 'Maintain island cooker and suspended hood as designed.',
    cost_impact: 0,
    time_impact_days: 0,
    due_date: '2026-04-20',
    priority: 'normal',
    status: 'approved',
    requested_by: 'user-001',
    approver_email: 'client@example.com',
    approval_note: 'Approved as per design. Proceed with MEP coordination.',
    approved_at: '2026-04-18T14:30:00Z',
    created_at: '2026-04-15T08:00:00Z',
    updated_at: '2026-04-18T14:30:00Z',
    options: [
      { id: 'opt-004', decision_id: 'dec-002', label: 'Maintain island cooker and suspended hood', description: 'As per design drawings', cost_impact: 0, time_impact_days: 0, is_recommended: true, sort_order: 1, created_at: '2026-04-15T08:00:00Z' },
    ],
  },
];

// ==========================================
// Demo Variations
// ==========================================
export const demoVariations: Variation[] = [
  {
    id: 'var-001',
    project_id: 'proj-001',
    stage_id: 'stage-010',
    linked_decision_id: 'dec-001',
    variation_no: 'VO-0001',
    title: 'Upgrade guest washroom wall finish to white marble tile',
    reason: 'Client finish upgrade',
    scope_description: 'Replace originally allowed ceramic wall tile with 600x1200mm white marble-effect porcelain tile, including revised adhesive and labour allowance.',
    cost_impact: 8500,
    time_impact_days: 3,
    programme_impact_note: '3-day extension to Finishes stage.',
    payment_required_before_work: true,
    status: 'submitted',
    submitted_by: 'user-001',
    approver_email: 'client@example.com',
    created_at: '2026-04-25T08:00:00Z',
    updated_at: '2026-04-25T08:00:00Z',
  },
];

// ==========================================
// Demo Payment Milestones
// ==========================================
export const demoPaymentMilestones: PaymentMilestone[] = [
  {
    id: 'pmt-001',
    project_id: 'proj-001',
    title: 'Mobilisation payment',
    due_trigger: 'Before site mobilisation',
    amount: 170000,
    percentage: 20,
    status: 'paid',
    amount_paid: 170000,
    invoice_no: 'INV-001',
    paid_at: '2026-04-05T10:00:00Z',
    created_by: 'user-001',
    created_at: '2026-03-30T08:00:00Z',
    updated_at: '2026-04-05T10:00:00Z',
  },
  {
    id: 'pmt-002',
    project_id: 'proj-001',
    linked_stage_id: 'stage-007',
    title: 'Superstructure milestone',
    due_trigger: 'Completion of ground-floor columns and beams',
    amount: 212500,
    percentage: 25,
    due_date: '2026-05-01',
    status: 'due',
    amount_paid: 0,
    created_by: 'user-001',
    created_at: '2026-04-28T08:00:00Z',
    updated_at: '2026-04-28T08:00:00Z',
  },
  {
    id: 'pmt-003',
    project_id: 'proj-001',
    linked_variation_id: 'var-001',
    title: 'Variation VO-0001 payment',
    due_trigger: 'Before upgraded tile procurement',
    amount: 8500,
    status: 'overdue',
    amount_paid: 0,
    due_date: '2026-04-28',
    created_by: 'user-001',
    created_at: '2026-04-25T08:00:00Z',
    updated_at: '2026-04-28T08:00:00Z',
  },
];

// ==========================================
// Demo Site Reports
// ==========================================
export const demoSiteReports: SiteReport[] = [
  {
    id: 'sr-001',
    project_id: 'proj-001',
    stage_id: 'stage-007',
    report_no: 'SR-0007',
    report_date: '2026-04-29',
    reporting_period: 'Week 4, April 2026',
    weather: 'Partly cloudy, dry working conditions',
    work_completed: 'Blockwork setting-out completed for first-floor partitions. Column formwork inspection carried out.',
    labour_on_site: 'Masons: 6, Carpenters: 3, Labourers: 5, Supervisor: 1',
    materials_delivered: 'Cement, quarry dust, blocks, binding wire',
    equipment_used: 'Concrete mixer, block cutter, level仪器',
    issues_blockers: 'Guest washroom tile selection pending approval. Variation payment not yet confirmed.',
    decisions_needed: 'Approve tile option and confirm variation payment before procurement.',
    safety_observations: 'All workers wore PPE. Fire extinguisher checked and accessible.',
    quality_observations: 'Formwork aligned within tolerance. Blockwork courses checked for plumb.',
    client_visible_summary: 'Superstructure works are progressing. Two client decisions/payment actions are required to avoid finish procurement delay.',
    status: 'published',
    prepared_by: 'user-001',
    created_at: '2026-04-29T17:00:00Z',
    updated_at: '2026-04-29T17:00:00Z',
    photos: [],
  },
  {
    id: 'sr-002',
    project_id: 'proj-001',
    stage_id: 'stage-006',
    report_no: 'SR-0006',
    report_date: '2026-04-22',
    reporting_period: 'Week 3, April 2026',
    weather: 'Hot and sunny',
    work_completed: 'Ground-floor slab casting completed. Curing in progress.',
    labour_on_site: 'Masons: 5, Carpenters: 4, Labourers: 6, Supervisor: 1',
    materials_delivered: 'Cement, sand, granite, steel reinforcement',
    equipment_used: 'Concrete mixer, poker vibrator, trowelling machine',
    issues_blockers: 'None this week.',
    decisions_needed: 'None.',
    safety_observations: 'Scaffolding inspected and deemed safe. First-aid kit restocked.',
    quality_observations: 'Slab surface finish acceptable. Cover to reinforcement checked.',
    client_visible_summary: 'Substructure works completed on schedule. Ready for superstructure commencement.',
    status: 'published',
    prepared_by: 'user-001',
    created_at: '2026-04-22T17:00:00Z',
    updated_at: '2026-04-22T17:00:00Z',
    photos: [],
  },
];

// ==========================================
// Demo Evidence Files
// ==========================================
export const demoEvidenceFiles: EvidenceFile[] = [
  {
    id: 'ev-001',
    project_id: 'proj-001',
    uploaded_by: 'user-001',
    file_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
    file_name: 'site-progress-1.jpg',
    file_type: 'photo',
    caption: 'Foundation excavation in progress',
    tags: ['foundation', 'excavation'],
    uploaded_at: '2026-02-15T10:00:00Z',
  },
  {
    id: 'ev-002',
    project_id: 'proj-001',
    uploaded_by: 'user-001',
    file_url: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=800',
    file_name: 'slab-casting.jpg',
    file_type: 'photo',
    caption: 'Ground-floor slab casting',
    tags: ['slab', 'concrete'],
    uploaded_at: '2026-04-20T14:00:00Z',
  },
  {
    id: 'ev-003',
    project_id: 'proj-001',
    uploaded_by: 'user-001',
    file_url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
    file_name: 'formwork-inspection.jpg',
    file_type: 'photo',
    caption: 'Column formwork inspection',
    tags: ['formwork', 'inspection'],
    uploaded_at: '2026-04-29T16:00:00Z',
  },
];

// ==========================================
// All Demo Data Export
// ==========================================
export const demoData = {
  profile: demoProfile,
  workspace: demoWorkspace,
  workspaceMembers: demoWorkspaceMembers,
  project: demoProject,
  projectMembers: demoProjectMembers,
  stages: demoStages,
  decisions: demoDecisions,
  variations: demoVariations,
  paymentMilestones: demoPaymentMilestones,
  siteReports: demoSiteReports,
  evidenceFiles: demoEvidenceFiles,
};

// ==========================================
// Default Stage Template
// ==========================================
export const defaultStages = [
  'Enquiry / Client Brief',
  'Feasibility / Budget Check',
  'Concept Design',
  'Design Development',
  'Consultant Coordination',
  'Building Permit / Regulatory Approval',
  'Tender / Contractor Selection',
  'Procurement Planning',
  'Site Mobilisation',
  'Substructure',
  'Superstructure',
  'Roofing',
  'MEP First Fix',
  'Finishes',
  'External Works',
  'Testing & Commissioning',
  'Snagging',
  'Handover',
  'Defects Liability / Aftercare',
];
