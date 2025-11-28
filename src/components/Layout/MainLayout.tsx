import React from 'react';
import Header from './Header';
import Gearbox3DViewer from '../Gearbox3D/Gearbox3DViewer';
import ComponentInspector from '../Inspector/ComponentInspector';
import RegulatoryPanel from '../Regulatory/RegulatoryPanel';

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100 font-sans">
      <Header />
      
      <main className="flex-1 flex overflow-hidden">
        {/* Left Panel: 3D Viewer */}
        <div className="w-[60%] relative border-r border-gray-200 bg-slate-900">
          <Gearbox3DViewer />
        </div>

        {/* Right Panel: Split Vertical */}
        <div className="w-[40%] flex flex-col h-full">
          {/* Top Right: Component Inspector */}
          <div className="h-[45%] border-b border-gray-200 bg-white relative z-20 shadow-sm">
            <ComponentInspector />
          </div>

          {/* Bottom Right: Regulatory Panel */}
          <div className="h-[55%] bg-white relative z-10">
            <RegulatoryPanel />
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
