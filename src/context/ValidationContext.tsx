import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  GearboxComponent, Requirement, TestCase, ValidationLogEntry, UserRole 
} from '../types';
import { initialComponents } from '../data/components';
import { initialRequirements } from '../data/requirements';
import { initialTestCases } from '../data/testCases';

interface ValidationContextType {
  components: GearboxComponent[];
  requirements: Requirement[];
  testCases: TestCase[];
  validationLog: ValidationLogEntry[];
  currentUserRole: UserRole;
  setCurrentUserRole: (role: UserRole) => void;
  
  // Actions
  updateComponentStatus: (id: string, status: GearboxComponent['status']) => void;
  updateRequirementStatus: (id: string, status: Requirement['status']) => void;
  runTestSimulation: (testId: string) => void;
}

const ValidationContext = createContext<ValidationContextType | undefined>(undefined);

export const ValidationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [components, setComponents] = useState<GearboxComponent[]>(initialComponents);
  const [requirements, setRequirements] = useState<Requirement[]>(initialRequirements);
  const [testCases, setTestCases] = useState<TestCase[]>(initialTestCases);
  const [validationLog, setValidationLog] = useState<ValidationLogEntry[]>([]);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('Safety Engineer');

  const addLogEntry = (
    targetType: ValidationLogEntry['targetType'],
    targetId: string,
    action: string,
    details?: Partial<ValidationLogEntry>
  ) => {
    const entry: ValidationLogEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      actor: currentUserRole,
      targetType,
      targetId,
      action,
      ...details
    };
    setValidationLog(prev => [entry, ...prev]);
  };

  const updateComponentStatus = (id: string, status: GearboxComponent['status']) => {
    const comp = components.find(c => c.id === id);
    if (!comp) return;
    
    const oldStatus = comp.status;
    setComponents(prev => prev.map(c => c.id === id ? { ...c, status, lastValidationDate: new Date().toISOString() } : c));
    
    addLogEntry('component', id, 'status_change', { fromStatus: oldStatus, toStatus: status });
  };

  const updateRequirementStatus = (id: string, status: Requirement['status']) => {
    const req = requirements.find(r => r.id === id);
    if (!req) return;

    const oldStatus = req.status;
    setRequirements(prev => prev.map(r => r.id === id ? { ...r, status, lastUpdated: new Date().toISOString() } : r));

    addLogEntry('requirement', id, 'status_change', { fromStatus: oldStatus, toStatus: status });
  };

  const runTestSimulation = (testId: string) => {
    const test = testCases.find(t => t.id === testId);
    if (!test) return;

    // Simulate 50/50 pass/fail for demo, unless it's a specific one we want fixed logic for.
    // Let's make it random but weighted towards pass for better demo flow, or just random.
    const passed = Math.random() > 0.3; 
    const newStatus = passed ? 'passed' : 'failed';
    
    setTestCases(prev => prev.map(t => t.id === testId ? { 
      ...t, 
      status: newStatus, 
      lastRun: new Date().toISOString() 
    } : t));

    addLogEntry('test', testId, 'test_run', { 
      comment: `Simulation result: ${newStatus}`,
      toStatus: newStatus
    });

    // Auto-update requirement status logic
    // If failed, mark requirement as non-compliant
    if (!passed) {
      updateRequirementStatus(test.requirementId, 'non_compliant');
      // Also mark linked components as non-compliant? Maybe too aggressive, but logical for PLM.
      test.componentIds.forEach(cId => {
        // Only update if not already non_compliant to avoid spam
        const comp = components.find(c => c.id === cId);
        if (comp && comp.status !== 'non_compliant') {
          updateComponentStatus(cId, 'non_compliant');
        }
      });
    }
  };

  return (
    <ValidationContext.Provider
      value={{
        components,
        requirements,
        testCases,
        validationLog,
        currentUserRole,
        setCurrentUserRole,
        updateComponentStatus,
        updateRequirementStatus,
        runTestSimulation
      }}
    >
      {children}
    </ValidationContext.Provider>
  );
};

export const useValidation = () => {
  const context = useContext(ValidationContext);
  if (!context) {
    throw new Error('useValidation must be used within a ValidationProvider');
  }
  return context;
};
