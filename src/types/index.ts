// Components
export type ComponentStatus = 'compliant' | 'non_compliant' | 'pending' | 'in_review';
export type ComponentType = 'gear' | 'shaft' | 'housing' | 'bearing' | 'clutch' | 'other';

export interface GearboxComponent {
  id: string;            // "C01"
  name: string;
  type: ComponentType;
  description: string;
  status: ComponentStatus;
  linkedRequirementIds: string[];
  lastValidationDate: string; // ISO date string
}

// Requirements
export type RequirementType = 'regulatory' | 'functional' | 'safety' | 'cybersecurity';
export type RequirementStatus = 'compliant' | 'non_compliant' | 'pending' | 'in_review';
export type Standard = 'ISO 26262' | 'UNECE R155' | 'UNECE R156' | 'Other';
export type LifecyclePhase = 'Design' | 'Validation' | 'Production' | 'Maintenance';

export interface Requirement {
  id: string; // "R-ISO26262-01"
  title: string;
  type: RequirementType;
  standard: Standard;
  lifecyclePhase: LifecyclePhase;
  description: string;
  linkedComponentIds: string[];
  status: RequirementStatus;
  lastUpdated: string;
  ownerRole: string; // "Safety engineer", etc.
}

// Functional Analysis
export interface FunctionalNode {
  id: string;
  title: string;
  description: string;
  linkedRequirementIds: string[];
  linkedComponentIds: string[];
  children?: FunctionalNode[];
}

// Tests
export type TestType = 'simulation' | 'bench' | 'software';
export type TestStatus = 'not_run' | 'in_progress' | 'passed' | 'failed';

export interface TestCase {
  id: string;
  name: string;
  requirementId: string;
  componentIds: string[];
  type: TestType;
  status: TestStatus;
  lastRun?: string;
  description?: string;
}

// Validation Log
export type UserRole = 'Design Engineer' | 'Safety Engineer' | 'Regulatory Manager' | 'Auditor';
export type LogTargetType = 'requirement' | 'component' | 'test';

export interface ValidationLogEntry {
  id: string;
  timestamp: string;
  actor: UserRole; 
  targetType: LogTargetType;
  targetId: string;
  action: string; // "status_change", "test_run", etc.
  fromStatus?: string;
  toStatus?: string;
  comment?: string;
}
