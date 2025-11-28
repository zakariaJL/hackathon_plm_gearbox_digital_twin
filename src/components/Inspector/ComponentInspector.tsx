import React, { useMemo, useState } from 'react';
import { useSelection } from '../../context/SelectionContext';
import { useValidation } from '../../context/ValidationContext';
import { StatusBadge, cn } from '../UI/Shared';
import { Search, AlertCircle, CheckCircle2 } from 'lucide-react';

const ComponentInspector: React.FC = () => {
  const { components, requirements } = useValidation();
  const { selectedComponentId, setSelectedComponentId, setSelectedRequirementId } = useSelection();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredComponents = useMemo(() => {
    return components.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || c.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [components, searchTerm, filterStatus]);

  const selectedComponent = components.find(c => c.id === selectedComponentId);

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200">
      {/* Header / Search */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">Components List</h2>
        <div className="flex gap-2 mb-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1.5 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search ID or Name..." 
              className="w-full pl-8 pr-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-plm-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="text-sm border border-gray-300 rounded px-1 bg-white"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All</option>
            <option value="compliant">OK</option>
            <option value="pending">Pending</option>
            <option value="non_compliant">Issues</option>
          </select>
        </div>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto">
        {filteredComponents.map(comp => (
          <div 
            key={comp.id}
            onClick={() => setSelectedComponentId(comp.id)}
            className={cn(
              "p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors",
              selectedComponentId === comp.id && "bg-plm-50 border-l-4 border-l-plm-500"
            )}
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium text-gray-900 text-sm">{comp.id} - {comp.name}</div>
                <div className="text-xs text-gray-500 mt-0.5 capitalize">{comp.type}</div>
              </div>
              <StatusBadge status={comp.status} />
            </div>
          </div>
        ))}
        {filteredComponents.length === 0 && (
          <div className="p-8 text-center text-gray-400 text-sm">No components found</div>
        )}
      </div>

      {/* Details Panel (Bottom of List) */}
      {selectedComponent && (
        <div className="p-4 border-t border-gray-200 bg-gray-50 shadow-inner h-1/2 overflow-y-auto">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-800">{selectedComponent.name}</h3>
            <span className="text-xs bg-gray-200 px-2 py-1 rounded font-mono">{selectedComponent.id}</span>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">{selectedComponent.description}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-2 rounded border border-gray-200">
              <div className="text-xs text-gray-400 uppercase">Status</div>
              <StatusBadge status={selectedComponent.status} />
            </div>
            <div className="bg-white p-2 rounded border border-gray-200">
              <div className="text-xs text-gray-400 uppercase">Last Validated</div>
              <div className="text-xs font-medium">{new Date(selectedComponent.lastValidationDate).toLocaleDateString()}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-gray-700 uppercase">Linked Requirements ({selectedComponent.linkedRequirementIds.length})</h4>
            {selectedComponent.linkedRequirementIds.length > 0 ? (
              <div className="space-y-1">
                {selectedComponent.linkedRequirementIds.map(reqId => {
                  const req = requirements.find(r => r.id === reqId);
                  return (
                    <button 
                      key={reqId}
                      onClick={() => setSelectedRequirementId(reqId)}
                      className="w-full text-left text-xs p-2 bg-white border border-gray-200 rounded hover:bg-plm-50 flex items-center gap-2"
                    >
                      {req?.status === 'non_compliant' ? <AlertCircle className="w-3 h-3 text-red-500" /> : <CheckCircle2 className="w-3 h-3 text-green-500" />}
                      <span className="truncate">{reqId}</span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="text-xs text-gray-400 italic">No requirements linked directly.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ComponentInspector;
