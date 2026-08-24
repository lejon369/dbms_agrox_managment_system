import React, { useState } from 'react';
import { Database, LayoutDashboard, Table2, GitFork, Zap, Terminal, FileCode, Presentation, Download, RefreshCw, CheckCircle2, Menu, X, ShieldCheck, Sparkles } from 'lucide-react';
import { ViewTab } from '../types/dbms';

interface NavbarProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  onDownloadZip: () => void;
  onResetDatabase: () => void;
  isGeneratingZip: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onDownloadZip,
  onResetDatabase,
  isGeneratingZip
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      group: 'Management',
      items: [
        { key: 'dashboard' as ViewTab, label: 'Dashboard & Overview', icon: LayoutDashboard, dotColor: 'bg-emerald-400' },
        
        
      ]
    },
    {
      group: 'Database Logic',
      items: [
        { key: 'triggers_procs' as ViewTab, label: 'Triggers & Procedures', icon: Zap, dotColor: 'bg-orange-400' },

        
      ]
    },
  ];

  const handleSelect = (tab: ViewTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-emerald-950 text-white flex items-center justify-between px-4 py-3 border-b border-emerald-800/60 sticky top-0 z-40">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-sm tracking-tight text-white block leading-none">AGRO-X</span>
            <span className="text-[10px] text-emerald-300 font-medium">DBMS LAB PROJECT v1.0</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onDownloadZip}
            disabled={isGeneratingZip}
            className="px-2.5 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1 transition"
          >
            <Download className="w-3 h-3" />
            <span>ZIP</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-emerald-900 text-emerald-200 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/60 pt-14" onClick={() => setMobileMenuOpen(false)}>
          <div className="bg-emerald-950 text-white w-72 h-full p-4 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="space-y-6">
              {navItems.map((group) => (
                <div key={group.group}>
                  <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold mb-2 px-2">
                    {group.group}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = currentTab === item.key;
                      return (
                        <button
                          key={item.key}
                          onClick={() => handleSelect(item.key)}
                          className={`w-full flex items-center px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-emerald-800 text-white font-semibold'
                              : 'text-emerald-100/80 hover:bg-emerald-900/80 hover:text-white'
                          }`}
                        >
                          <span className={`w-2 h-2 rounded-full mr-3 shrink-0 ${isActive ? item.dotColor : 'border border-emerald-400'}`}></span>
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-emerald-800/80 space-y-3">
              <button
                onClick={onResetDatabase}
                className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-md bg-emerald-900 hover:bg-emerald-800 text-xs text-emerald-200 border border-emerald-700/50"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Database</span>
              </button>

              <div className="p-3 bg-emerald-900/40 rounded-lg text-xs border border-emerald-800/40">
                <div className="text-[10px] text-emerald-400 font-bold uppercase">Presentation Date</div>
                <div className="text-sm font-semibold text-emerald-200">22 August 2026</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex w-64 bg-emerald-950 text-white flex-col shrink-0 border-r border-emerald-900/60 select-none">
        {/* Brand Header */}
        <div className="p-6 border-b border-emerald-800/50">
          <div className="flex items-center space-x-2.5 mb-1">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-md">
              <Database className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">AGRO-X</h1>
          </div>
          <p className="text-xs text-emerald-300 font-medium opacity-80 pl-1">DBMS LAB PROJECT v1.0</p>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 p-4 space-y-6 overflow-y-auto scrollbar-none">
          {navItems.map((group) => (
            <div key={group.group}>
              <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold mb-2 px-2">
                {group.group}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => handleSelect(item.key)}
                      className={`w-full flex items-center px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-emerald-800 text-white font-semibold shadow-sm'
                          : 'text-emerald-100/80 hover:bg-emerald-900/80 hover:text-white'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full mr-3 shrink-0 ${isActive ? item.dotColor : 'border border-emerald-400'}`}></span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        
      </aside>
    </>
  );
};
