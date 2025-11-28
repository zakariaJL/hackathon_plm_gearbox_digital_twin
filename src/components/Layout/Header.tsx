import React from 'react';
import { Box } from 'lucide-react';
import { useValidation } from '../../context/ValidationContext';
import { UserRole } from '../../types';

const Header: React.FC = () => {
  const { currentUserRole, setCurrentUserRole } = useValidation();

  const roles: UserRole[] = ['Design Engineer', 'Safety Engineer', 'Regulatory Manager', 'Auditor'];

  return (
    <header className="h-16 bg-slate-900 text-white px-6 flex items-center justify-between shadow-md shrink-0 z-50 relative">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-plm-500 rounded flex items-center justify-center">
          <Box className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight">Gearbox<span className="text-plm-400">Twin</span> PLM</h1>
          <div className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Regulatory Digital Twin</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-800 rounded px-3 py-1.5 border border-slate-700">
          <span className="text-xs text-slate-400 uppercase font-bold">Role:</span>
          <select 
            className="bg-transparent text-sm font-medium focus:outline-none text-white cursor-pointer"
            value={currentUserRole}
            onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
          >
            {roles.map(r => (
              <option key={r} value={r} className="bg-slate-800 text-white">{r}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
