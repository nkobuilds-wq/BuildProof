// ==========================================
// BuildProof TypeScript Types
// ==========================================

export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'archived';
export type StageStatus = 'not_started' | 'in_progress' | 'completed' | 'delayed' | 'blocked';
export type DecisionStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'revision_requested' | 'expired';
export type VariationStatus = 'draft' | 'submitted' | 'approved' | 'rejected' | 'implemented' | 'invoiced' | 'paid';
export type PaymentStatus = 'not_due' | 'due' | 'part_paid' | 'paid' | 'overdue';
export type EvidenceType = 'photo' | 'drawing' | 'receipt' | 'instruction' | 'delivery_note' | 'approval' | 'report' | 'other';
export type Priority = 'low' | 'normal' | 'high' | 'critical';
export type WorkspaceRole = 'owner' | 'admin' | 'project_manager' | 'member' | 'viewer';
export type ProjectRole = 'owner' | 'project_manager' | 'client' | 'consultant' | 'contractor' | 'viewer';

// ==========================================
// Profile & Auth
// ==========================================
export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  country: string;
  created_at: string;
  updated_at: string;
}

// ==========================================
// Workspace
// ==========================================
export interface Workspace {
  id: string;
  name: string;
  industry?: string;
  country: string;
  default_currency: string;
  logo_url?: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: string;
  role: WorkspaceRole;
  status: 'active' | 'inactive';
  created_at: string;
  profile?: Profile;
}

// ==========================================
// Projects
// ==========================================
export interface Project {
  id: string;
  workspace_id: string;
  project_code?: string;
  name: string;
  project_type?: string;
  location?: string;
  client_name?: string;
  client_email?: string;
  description?: string;
  currency: string;
  contract_sum: number;
  start_date?: string;
  planned_completion_date?: string;
  actual_completion_date?: string;
  current_stage_id?: string;
  status: ProjectStatus;
  health_score: number;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface ProjectMember {
  id: string;
  project_id: string;
  user_id?: string;
  name: string;
  email: string;
  project_role: ProjectRole;
  can_approve: boolean;
  status: 'active' | 'inactive';
  created_at: string;
}

// ==========================================
// Stages
// ==========================================
export interface ProjectStage {
  id: string;
  project_id: string;
  name: string;
  sort_order: number;
  planned_start?: string;
  planned_end?: string;
  actual_start?: string;
  actual_end?: string;
  responsible_user_id?: string;
  status: StageStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
}

// ==========================================
// Decisions
// ==========================================
export interface Decision {
  id: string;
  project_id: string;
  stage_id?: string;
  ref_no: string;
  title: string;
  category?: string;
  decision_required: string;
  recommended_option?: string;
  cost_impact: number;
  time_impact_days: number;
  due_date?: string;
  priority: Priority;
  status: DecisionStatus;
  requested_by?: string;
  approver_email?: string;
  approver_user_id?: string;
  approval_note?: string;
  approved_at?: string;
  created_at: string;
  updated_at: string;
  options?: DecisionOption[];
}

export interface DecisionOption {
  id: string;
  decision_id: string;
  label: string;
  description?: string;
  cost_impact: number;
  time_impact_days: number;
  is_recommended: boolean;
  sort_order: number;
  created_at: string;
}

// ==========================================
// Variations
// ==========================================
export interface Variation {
  id: string;
  project_id: string;
  stage_id?: string;
  linked_decision_id?: string;
  variation_no: string;
  title: string;
  reason?: string;
  scope_description: string;
  cost_impact: number;
  time_impact_days: number;
  programme_impact_note?: string;
  payment_required_before_work: boolean;
  status: VariationStatus;
  submitted_by?: string;
  approver_email?: string;
  approver_user_id?: string;
  approval_note?: string;
  approved_at?: string;
  invoice_no?: string;
  paid_at?: string;
  created_at: string;
  updated_at: string;
}

// ==========================================
// Payments
// ==========================================
export interface PaymentMilestone {
  id: string;
  project_id: string;
  linked_stage_id?: string;
  linked_variation_id?: string;
  title: string;
  due_trigger?: string;
  amount: number;
  percentage?: number;
  due_date?: string;
  invoice_no?: string;
  status: PaymentStatus;
  amount_paid: number;
  payment_note?: string;
  receipt_url?: string;
  created_by?: string;
  paid_at?: string;
  created_at: string;
  updated_at: string;
}

// ==========================================
// Site Reports
// ==========================================
export interface SiteReport {
  id: string;
  project_id: string;
  stage_id?: string;
  report_no: string;
  report_date: string;
  reporting_period?: string;
  weather?: string;
  work_completed?: string;
  labour_on_site?: string;
  materials_delivered?: string;
  equipment_used?: string;
  issues_blockers?: string;
  decisions_needed?: string;
  safety_observations?: string;
  quality_observations?: string;
  client_visible_summary?: string;
  status: 'draft' | 'published';
  prepared_by?: string;
  created_at: string;
  updated_at: string;
  photos?: SiteReportPhoto[];
}

export interface SiteReportPhoto {
  id: string;
  site_report_id: string;
  evidence_file_id?: string;
  photo_url: string;
  caption?: string;
  sort_order: number;
  created_at: string;
}

// ==========================================
// Evidence
// ==========================================
export interface EvidenceFile {
  id: string;
  workspace_id?: string;
  project_id: string;
  uploaded_by?: string;
  file_url: string;
  file_name?: string;
  file_type: EvidenceType;
  mime_type?: string;
  file_size_bytes?: number;
  caption?: string;
  tags: string[];
  linked_table?: string;
  linked_record_id?: string;
  taken_at?: string;
  uploaded_at: string;
}

// ==========================================
// Activity & Notifications
// ==========================================
export interface ActivityLog {
  id: string;
  workspace_id?: string;
  project_id?: string;
  actor_id?: string;
  action: string;
  entity_type?: string;
  entity_id?: string;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Notification {
  id: string;
  workspace_id?: string;
  project_id?: string;
  user_id?: string;
  title: string;
  body?: string;
  type?: string;
  read_at?: string;
  created_at: string;
}

// ==========================================
// UI Helpers
// ==========================================
export interface DashboardCard {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: string;
  status?: string;
  link?: string;
}

export interface HealthScoreBreakdown {
  base: number;
  pendingDecisions: number;
  pendingVariations: number;
  overduePayments: number;
  overdueStages: number;
  total: number;
}
