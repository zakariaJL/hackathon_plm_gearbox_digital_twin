import { Requirement } from '../types';

export const initialRequirements: Requirement[] = [
  {
    id: 'R-ISO26262-01',
    title: 'Housing Integrity under Crash',
    type: 'safety',
    standard: 'ISO 26262',
    lifecyclePhase: 'Design',
    description: 'The gearbox housing must maintain structural integrity under 50g impact.',
    linkedComponentIds: ['C01'],
    status: 'compliant',
    lastUpdated: '2024-01-10T08:00:00Z',
    ownerRole: 'Safety Engineer'
  },
  {
    id: 'R-ISO26262-02',
    title: 'Gear Tooth Durability',
    type: 'safety',
    standard: 'ISO 26262',
    lifecyclePhase: 'Validation',
    description: 'Gear teeth must withstand 10^7 cycles at max torque without fracture.',
    linkedComponentIds: ['C03', 'C04'],
    status: 'pending',
    lastUpdated: '2024-02-05T10:00:00Z',
    ownerRole: 'Mechanical Engineer'
  },
  {
    id: 'R-UNECE-R155-01',
    title: 'TCU Cybersecurity Auth',
    type: 'cybersecurity',
    standard: 'UNECE R155',
    lifecyclePhase: 'Production',
    description: 'The TCU must implement secure boot and authenticated CAN messages.',
    linkedComponentIds: ['C07'],
    status: 'non_compliant',
    lastUpdated: '2024-02-28T09:30:00Z',
    ownerRole: 'Cybersecurity Manager'
  },
  {
    id: 'R-UNECE-R156-01',
    title: 'Software Update Management',
    type: 'regulatory',
    standard: 'UNECE R156',
    lifecyclePhase: 'Maintenance',
    description: 'Ensure OTA updates for TCU are logged and reversible.',
    linkedComponentIds: ['C07'],
    status: 'pending',
    lastUpdated: '2024-01-15T14:20:00Z',
    ownerRole: 'Regulatory Manager'
  },
  {
    id: 'R-FUNC-01',
    title: 'Oil Leakage Prevention',
    type: 'functional',
    standard: 'Other',
    lifecyclePhase: 'Design',
    description: 'No oil leakage allowed under operating temperatures -40 to 120C.',
    linkedComponentIds: ['C01'],
    status: 'compliant',
    lastUpdated: '2023-11-20T11:00:00Z',
    ownerRole: 'Systems Engineer'
  },
  {
    id: 'R-FUNC-02',
    title: 'Torque Transmission Efficiency',
    type: 'functional',
    standard: 'Other',
    lifecyclePhase: 'Validation',
    description: 'Overall efficiency must exceed 95% in 4th gear.',
    linkedComponentIds: ['C02', 'C03', 'C04', 'C05'],
    status: 'in_review',
    lastUpdated: '2024-02-20T15:00:00Z',
    ownerRole: 'Systems Engineer'
  },
  {
    id: 'R-FUNC-03',
    title: 'Output Shaft Vibration',
    type: 'functional',
    standard: 'Other',
    lifecyclePhase: 'Validation',
    description: 'Vibration at output shaft must not exceed 5mm/s RMS.',
    linkedComponentIds: ['C05'],
    status: 'non_compliant',
    lastUpdated: '2024-02-25T16:00:00Z',
    ownerRole: 'Test Engineer'
  }
];
