import { GearboxComponent } from '../types';

export const initialComponents: GearboxComponent[] = [
  {
    id: 'C01',
    name: 'Main Housing',
    type: 'housing',
    description: 'Primary aluminum alloy casing for the gearbox assembly.',
    status: 'compliant',
    linkedRequirementIds: ['R-ISO26262-01', 'R-FUNC-01'],
    lastValidationDate: '2024-01-15T10:00:00Z'
  },
  {
    id: 'C02',
    name: 'Input Shaft',
    type: 'shaft',
    description: 'High-strength steel input shaft connecting to clutch.',
    status: 'pending',
    linkedRequirementIds: ['R-FUNC-02'],
    lastValidationDate: '2023-12-20T14:30:00Z'
  },
  {
    id: 'C03',
    name: 'Primary Gear (1st)',
    type: 'gear',
    description: 'Helical gear for first gear ratio.',
    status: 'compliant',
    linkedRequirementIds: ['R-FUNC-02', 'R-ISO26262-02'],
    lastValidationDate: '2024-02-01T09:15:00Z'
  },
  {
    id: 'C04',
    name: 'Secondary Gear (2nd)',
    type: 'gear',
    description: 'Helical gear for second gear ratio.',
    status: 'in_review',
    linkedRequirementIds: ['R-FUNC-02'],
    lastValidationDate: '2024-02-10T11:20:00Z'
  },
  {
    id: 'C05',
    name: 'Output Shaft',
    type: 'shaft',
    description: 'Transmits torque to the differential.',
    status: 'non_compliant',
    linkedRequirementIds: ['R-FUNC-03'],
    lastValidationDate: '2024-02-25T16:45:00Z'
  },
  {
    id: 'C06',
    name: 'Bearing Set A',
    type: 'bearing',
    description: 'Main bearings for input shaft support.',
    status: 'compliant',
    linkedRequirementIds: [],
    lastValidationDate: '2024-01-20T13:00:00Z'
  },
  {
    id: 'C07',
    name: 'TCU Module',
    type: 'other',
    description: 'Transmission Control Unit electronic module.',
    status: 'pending',
    linkedRequirementIds: ['R-UNECE-R155-01', 'R-UNECE-R156-01'],
    lastValidationDate: '2024-02-28T09:00:00Z'
  }
];
