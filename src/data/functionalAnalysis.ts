import { FunctionalNode } from '../types';

export const initialFunctionalAnalysis: FunctionalNode[] = [
  {
    id: 'F-01',
    title: 'Gearbox Main Functions',
    description: 'Core capabilities of the transmission system',
    linkedRequirementIds: [],
    linkedComponentIds: [],
    children: [
      {
        id: 'F-01-01',
        title: 'Transmit Torque',
        description: 'Transfer power from engine to wheels',
        linkedRequirementIds: ['R-FUNC-02'],
        linkedComponentIds: ['C02', 'C03', 'C04', 'C05'],
        children: [
          {
            id: 'F-01-01-01',
            title: 'Adapt Torque Ratio',
            description: 'Provide multiple gear ratios',
            linkedRequirementIds: ['R-ISO26262-02'],
            linkedComponentIds: ['C03', 'C04']
          }
        ]
      },
      {
        id: 'F-01-02',
        title: 'Ensure Integrity & Safety',
        description: 'Protect passengers and system',
        linkedRequirementIds: ['R-ISO26262-01', 'R-FUNC-01'],
        linkedComponentIds: ['C01'],
        children: []
      },
      {
        id: 'F-01-03',
        title: 'Cybersecurity & Data',
        description: 'Protect against unauthorized access',
        linkedRequirementIds: ['R-UNECE-R155-01', 'R-UNECE-R156-01'],
        linkedComponentIds: ['C07'],
        children: []
      }
    ]
  }
];
