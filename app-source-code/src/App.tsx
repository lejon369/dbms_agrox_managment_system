import React, { useState } from 'react';
import { AgroXDatabaseEngine } from './engine/sqlEngine';
import { DatabaseState, ViewTab } from './types/dbms';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { TableExplorerView } from './components/TableExplorerView';
import { ERDiagramView } from './components/ERDiagramView';
import { TriggerProcedureView } from './components/TriggerProcedureView';
import { QueryDemonstrationView } from './components/QueryDemonstrationView';
import { SqlScriptsView } from './components/SqlScriptsView';
import { PresentationView } from './components/PresentationView';
import { generateAgroXZip } from './utils/zipGenerator';
import { CheckCircle2, Download, Database, ShieldCheck, ExternalLink, RefreshCw } from 'lucide-react';

export default function App() {
  const [dbEngine] = useState<AgroXDatabaseEngine>(() => new AgroXDatabaseEngine());
  const [dbState, setDbState] = useState<DatabaseState>(() => dbEngine.getState());
  const [currentTab, setCurrentTab] = useState<ViewTab>('dashboard');
  const [isGeneratingZip, setIsGeneratingZip] = useState<boolean>(false);
  const [zipSuccessToast, setZipSuccessToast] = useState<boolean>(false);

  const refreshDbState = () => {
    setDbState({ ...dbEngine.getState() });
  };

  const handleResetDatabase = () => {
    if (window.confirm('Reset AGRO-X database back to default initial seed data?')) {
      dbEngine.resetDatabase();
      refreshDbState();
    }
  };

  const handleDownloadZip = async () => {
    setIsGeneratingZip(true);
    try {
      const blob = await generateAgroXZip();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'AGRO_X_DBMS_Lab_Project.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setZipSuccessToast(true);
      setTimeout(() => setZipSuccessToast(false), 5000);
    } catch (err) {
      console.error('Error generating project ZIP:', err);
      alert('Failed to package project ZIP. Please try again.');
    } finally {
      setIsGeneratingZip(false);
    }
  };

  const tabTitleMap: Record<ViewTab, { title: string; subtitle: string }> = {
    dashboard: { title: 'Smart Agriculture Dashboard', subtitle: 'Overview & Mandatory Requirements' },
   
    triggers_procs: { title: 'Trigger & Stored Procedure Studio', subtitle: 'Live State Transition Simulator & Procedure Runner' },
   
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onDownloadZip={handleDownloadZip}
        onResetDatabase={handleResetDatabase}
        isGeneratingZip={isGeneratingZip}
      />

      {/* Main Viewport */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-slate-50">
        {/* Top Header Bar (Clean Minimalism Style) */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8 shrink-0 shadow-xs z-10">
          <div className="flex items-center space-x-3">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-slate-800 tracking-tight">
                {tabTitleMap[currentTab]?.title || 'AGRO-X Dashboard'}
              </h2>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {tabTitleMap[currentTab]?.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Status Pills */}
            <div className="hidden md:flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Active</span>
            </div>

            <div className="hidden sm:flex items-center space-x-1.5 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>21/21 Verified</span>
            </div>


            {/* Student Role Avatar */}
            <div 
              title="Student Presenter / DB Administrator" 
              className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-xs font-bold text-slate-700 select-none shadow-xs"
            >
              RA
            </div>
          </div>
        </header>

        {/* Scrollable Main Content Canvas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {currentTab === 'dashboard' && (
              <DashboardView
                dbState={dbState}
                onNavigate={setCurrentTab}
                onDownloadZip={handleDownloadZip}
              />
            )}

            {currentTab === 'tables' && (
              <TableExplorerView
                dbEngine={dbEngine}
                dbState={dbState}
                onRefresh={refreshDbState}
              />
            )}

           

            {currentTab === 'triggers_procs' && (
              <TriggerProcedureView
                dbEngine={dbEngine}
                dbState={dbState}
                onRefresh={refreshDbState}
              />
            )}

            {currentTab === 'queries' && (
              <QueryDemonstrationView
                dbEngine={dbEngine}
                onRefresh={refreshDbState}
              />
            )}

            {currentTab === 'sql_scripts' && (
              <SqlScriptsView />
            )}

         
          </div>
        </div>

        {/* Bottom Status Bar */}
      
      </main>

      
    </div>
  );
}
