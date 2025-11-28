import React, { useState } from 'react';
import { useValidation } from '../../context/ValidationContext';
import { useSelection } from '../../context/SelectionContext';
import { StatusBadge, Card, cn } from '../UI/Shared';
import { ChevronDown, ChevronRight, Play, FileText, AlertTriangle, CheckCircle } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';

// --- TAB 1: REQUIREMENTS ---
const RequirementsTab: React.FC = () => {
  const { requirements, updateRequirementStatus } = useValidation();
  const { selectedRequirementId, setSelectedRequirementId } = useSelection();
  const [filter, setFilter] = useState('all');

  const filteredReqs = requirements.filter(r => filter === 'all' || r.type === filter);

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-gray-200 overflow-y-auto p-4">
        <div className="flex justify-between mb-4">
          <h3 className="font-bold text-gray-700">Requirements List</h3>
          <select className="text-sm border rounded" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All Types</option>
            <option value="regulatory">Regulatory</option>
            <option value="functional">Functional</option>
            <option value="safety">Safety</option>
            <option value="cybersecurity">Cybersecurity</option>
          </select>
        </div>
        <div className="space-y-2">
          {filteredReqs.map(req => (
            <div 
              key={req.id}
              onClick={() => setSelectedRequirementId(req.id)}
              className={cn(
                "p-3 rounded border border-gray-200 cursor-pointer hover:shadow-sm transition-all",
                selectedRequirementId === req.id ? "bg-plm-50 border-plm-500 ring-1 ring-plm-500" : "bg-white"
              )}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-mono text-xs font-bold text-gray-500">{req.id}</span>
                <StatusBadge status={req.status} />
              </div>
              <div className="font-medium text-sm text-gray-900">{req.title}</div>
              <div className="flex gap-2 mt-2 text-xs text-gray-500">
                <span className="bg-gray-100 px-1.5 py-0.5 rounded">{req.standard}</span>
                <span className="bg-gray-100 px-1.5 py-0.5 rounded">{req.lifecyclePhase}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-1/2 p-6 bg-gray-50 overflow-y-auto">
        {selectedRequirementId ? (
          (() => {
            const req = requirements.find(r => r.id === selectedRequirementId);
            if (!req) return <div>Not found</div>;
            return (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">{req.title}</h2>
                  <div className="flex gap-2 items-center text-sm text-gray-500">
                    <span className="font-mono">{req.id}</span>
                    <span>•</span>
                    <span>{req.ownerRole}</span>
                  </div>
                </div>

                <Card title="Details">
                  <p className="text-sm text-gray-700 mb-4">{req.description}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block text-gray-400 text-xs uppercase">Standard</span>
                      {req.standard}
                    </div>
                    <div>
                      <span className="block text-gray-400 text-xs uppercase">Type</span>
                      <span className="capitalize">{req.type}</span>
                    </div>
                  </div>
                </Card>

                <Card title="Validation Control">
                   <p className="text-xs text-gray-500 mb-3">Manually override status for PLM workflow simulation.</p>
                   <div className="flex gap-2">
                     <button onClick={() => updateRequirementStatus(req.id, 'compliant')} className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Mark Compliant</button>
                     <button onClick={() => updateRequirementStatus(req.id, 'in_review')} className="px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600">Start Review</button>
                     <button onClick={() => updateRequirementStatus(req.id, 'non_compliant')} className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">Reject</button>
                   </div>
                </Card>

                <div>
                   <h4 className="font-bold text-sm text-gray-700 mb-2">Linked Components</h4>
                   <div className="flex flex-wrap gap-2">
                     {req.linkedComponentIds.map(cid => (
                       <span key={cid} className="px-2 py-1 bg-white border border-gray-300 rounded text-xs font-mono">{cid}</span>
                     ))}
                   </div>
                </div>
              </div>
            );
          })()
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <FileText className="w-12 h-12 mb-2 opacity-20" />
            <p>Select a requirement to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- TAB 2: FUNCTIONAL ANALYSIS ---
import { initialFunctionalAnalysis } from '../../data/functionalAnalysis'; // Direct import for tree structure since it's static in this demo, or add to context if dynamic needed. 
// Actually, let's just use the imported data for the tree structure, assuming it doesn't change structure in this demo.

const FunctionalNodeItem = ({ node, depth = 0 }: { node: any, depth?: number }) => {
    const [expanded, setExpanded] = useState(true);
    const hasChildren = node.children && node.children.length > 0;

    return (
        <div className="select-none">
            <div 
                className="flex items-center gap-2 py-2 hover:bg-gray-100 rounded px-2 cursor-pointer"
                style={{ paddingLeft: `${depth * 20 + 8}px` }}
                onClick={() => setExpanded(!expanded)}
            >
                {hasChildren ? (
                    expanded ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />
                ) : <span className="w-4" />}
                <div className="flex-1">
                    <div className="text-sm font-medium text-gray-800">{node.title}</div>
                    <div className="text-xs text-gray-500">{node.description}</div>
                </div>
                {node.linkedRequirementIds.length > 0 && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                        {node.linkedRequirementIds.length} Reqs
                    </span>
                )}
            </div>
            {expanded && hasChildren && (
                <div>
                    {node.children.map((child: any) => (
                        <FunctionalNodeItem key={child.id} node={child} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    )
}

const FunctionalAnalysisTab: React.FC = () => {
    return (
        <div className="p-6 overflow-y-auto h-full">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Functional Breakdown Structure</h3>
                {initialFunctionalAnalysis.map(node => (
                    <FunctionalNodeItem key={node.id} node={node} />
                ))}
            </div>
        </div>
    );
};

// --- TAB 3: TESTS & VALIDATION ---
const TestsValidationTab: React.FC = () => {
    const { testCases, runTestSimulation, validationLog } = useValidation();

    return (
        <div className="flex h-full">
             <div className="w-2/3 p-6 overflow-y-auto border-r border-gray-200">
                <h3 className="font-bold text-gray-800 mb-4">Test Execution Plan</h3>
                <div className="space-y-3">
                    {testCases.map(test => (
                        <div key={test.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex justify-between items-center">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-mono text-xs font-bold text-gray-500">{test.id}</span>
                                    <span className={cn("text-xs px-2 py-0.5 rounded capitalize border", 
                                        test.type === 'simulation' ? "bg-purple-50 border-purple-200 text-purple-700" : "bg-orange-50 border-orange-200 text-orange-700"
                                    )}>{test.type}</span>
                                </div>
                                <h4 className="font-medium text-gray-900">{test.name}</h4>
                                <div className="text-xs text-gray-500 mt-1">
                                    Linked to: {test.requirementId}
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <StatusBadge status={test.status} />
                                    {test.lastRun && <div className="text-xs text-gray-400 mt-1">Last: {new Date(test.lastRun).toLocaleDateString()}</div>}
                                </div>
                                <button 
                                    onClick={() => runTestSimulation(test.id)}
                                    className="p-2 bg-plm-600 text-white rounded-full hover:bg-plm-700 shadow-md transition-transform active:scale-95"
                                    title="Run Simulation"
                                >
                                    <Play className="w-4 h-4 fill-current" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
             
             <div className="w-1/3 bg-gray-50 p-4 overflow-y-auto">
                <h3 className="font-bold text-xs text-gray-500 uppercase mb-4 tracking-wider">Validation History Log</h3>
                <div className="relative border-l border-gray-300 ml-2 space-y-6">
                    {validationLog.map(log => (
                        <div key={log.id} className="ml-4 relative">
                            <div className="absolute -left-[21px] top-0 w-3 h-3 bg-gray-300 rounded-full ring-4 ring-gray-50" />
                            <div className="text-xs text-gray-400 mb-0.5">{new Date(log.timestamp).toLocaleTimeString()}</div>
                            <div className="text-sm font-medium text-gray-800">{log.action.replace('_', ' ').toUpperCase()}</div>
                            <div className="text-xs text-gray-600 mt-1">
                                {log.actor} updated <span className="font-mono">{log.targetId}</span>
                            </div>
                            {log.comment && (
                                <div className="mt-1 text-xs italic text-gray-500 bg-white p-1.5 border border-gray-200 rounded">
                                    "{log.comment}"
                                </div>
                            )}
                        </div>
                    ))}
                    {validationLog.length === 0 && <div className="ml-4 text-sm text-gray-400 italic">No activity recorded yet.</div>}
                </div>
             </div>
        </div>
    );
};

// --- TAB 4: DASHBOARD ---
const ComplianceDashboardTab: React.FC = () => {
    const { requirements } = useValidation();

    const reqStats = [
        { name: 'Compliant', value: requirements.filter(r => r.status === 'compliant').length, color: '#22c55e' },
        { name: 'Non-Compliant', value: requirements.filter(r => r.status === 'non_compliant').length, color: '#ef4444' },
        { name: 'Pending', value: requirements.filter(r => ['pending', 'in_review'].includes(r.status)).length, color: '#eab308' },
    ];

    const dataByStandard = [
        { name: 'ISO 26262', value: requirements.filter(r => r.standard === 'ISO 26262').length },
        { name: 'UNECE R155', value: requirements.filter(r => r.standard === 'UNECE R155').length },
        { name: 'Functional', value: requirements.filter(r => r.standard === 'Other').length },
    ];

    return (
        <div className="p-6 overflow-y-auto h-full bg-gray-50">
            <div className="grid grid-cols-2 gap-6 mb-8">
                <Card title="Overall Compliance">
                    <div className="h-48 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie 
                                    data={reqStats} 
                                    innerRadius={60} 
                                    outerRadius={80} 
                                    paddingAngle={5} 
                                    dataKey="value"
                                >
                                    {reqStats.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card title="Requirements by Standard">
                    <div className="h-48">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dataByStandard} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Critical Issues</h3>
                <div className="space-y-2">
                    {requirements.filter(r => r.status === 'non_compliant').map(r => (
                        <div key={r.id} className="bg-red-50 border border-red-200 p-3 rounded flex justify-between items-center">
                             <div className="flex items-center gap-3">
                                 <AlertTriangle className="text-red-500 w-5 h-5" />
                                 <div>
                                     <div className="text-sm font-bold text-red-800">{r.id}: {r.title}</div>
                                     <div className="text-xs text-red-600">Standard: {r.standard} • Phase: {r.lifecyclePhase}</div>
                                 </div>
                             </div>
                             <button className="text-xs bg-white border border-red-200 text-red-700 px-2 py-1 rounded hover:bg-red-100">View</button>
                        </div>
                    ))}
                    {requirements.filter(r => r.status === 'non_compliant').length === 0 && (
                        <div className="text-sm text-green-600 flex items-center gap-2 bg-green-50 p-3 rounded border border-green-200">
                            <CheckCircle className="w-5 h-5" />
                            All requirements are compliant!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const RegulatoryPanel: React.FC = () => {
    const [activeTab, setActiveTab] = useState('requirements');

    return (
        <div className="flex flex-col h-full bg-white border-t border-gray-200 shadow-lg relative z-10">
            {/* Tabs Header */}
            <div className="flex border-b border-gray-200 bg-gray-100">
                <button 
                    onClick={() => setActiveTab('requirements')}
                    className={cn("px-4 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'requirements' ? "border-plm-600 text-plm-800 bg-white" : "border-transparent text-gray-500 hover:text-gray-700")}
                >
                    Requirements
                </button>
                <button 
                    onClick={() => setActiveTab('functional')}
                    className={cn("px-4 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'functional' ? "border-plm-600 text-plm-800 bg-white" : "border-transparent text-gray-500 hover:text-gray-700")}
                >
                    Functional Analysis
                </button>
                <button 
                    onClick={() => setActiveTab('tests')}
                    className={cn("px-4 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'tests' ? "border-plm-600 text-plm-800 bg-white" : "border-transparent text-gray-500 hover:text-gray-700")}
                >
                    Tests & Validation
                </button>
                <button 
                    onClick={() => setActiveTab('dashboard')}
                    className={cn("px-4 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'dashboard' ? "border-plm-600 text-plm-800 bg-white" : "border-transparent text-gray-500 hover:text-gray-700")}
                >
                    Compliance Dashboard
                </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-hidden relative">
                {activeTab === 'requirements' && <RequirementsTab />}
                {activeTab === 'functional' && <FunctionalAnalysisTab />}
                {activeTab === 'tests' && <TestsValidationTab />}
                {activeTab === 'dashboard' && <ComplianceDashboardTab />}
            </div>
        </div>
    );
};

export default RegulatoryPanel;
