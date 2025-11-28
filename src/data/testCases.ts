import { TestCase } from '../types';

export const initialTestCases: TestCase[] = [
  {
    id: 'T-001',
    name: 'Housing Impact Test 50g',
    requirementId: 'R-ISO26262-01',
    componentIds: ['C01'],
    type: 'bench',
    status: 'passed',
    lastRun: '2024-01-15T10:00:00Z',
    description: 'Drop test simulation with 50g sensor load.'
  },
  {
    id: 'T-002',
    name: 'Gear Fatigue Simulation',
    requirementId: 'R-ISO26262-02',
    componentIds: ['C03', 'C04'],
    type: 'simulation',
    status: 'not_run',
    description: 'FEA analysis of tooth stress over 10^7 cycles.'
  },
  {
    id: 'T-003',
    name: 'TCU Penetration Test',
    requirementId: 'R-UNECE-R155-01',
    componentIds: ['C07'],
    type: 'software',
    status: 'failed',
    lastRun: '2024-02-28T09:00:00Z',
    description: 'Attempt to inject unauthenticated CAN messages.'
  },
  {
    id: 'T-004',
    name: 'Oil Seal Pressure Test',
    requirementId: 'R-FUNC-01',
    componentIds: ['C01'],
    type: 'bench',
    status: 'passed',
    lastRun: '2023-11-20T11:00:00Z',
    description: 'Pressurize housing to 5 bar and check for leaks.'
  },
  {
    id: 'T-005',
    name: 'Vibration Analysis',
    requirementId: 'R-FUNC-03',
    componentIds: ['C05'],
    type: 'bench',
    status: 'failed',
    lastRun: '2024-02-25T16:00:00Z',
    description: 'Measure RMS vibration at 3000 RPM.'
  }
];
