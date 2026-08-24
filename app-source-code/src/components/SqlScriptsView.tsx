import React, { useState } from 'react';
import { RAW_SQL_SCRIPTS } from '../data/agroXSql';
import { FileCode, Download, Copy, Check, Terminal, FileText, Database } from 'lucide-react';

export const SqlScriptsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<keyof typeof RAW_SQL_SCRIPTS>('allInOne');
  const [copied, setCopied] = useState<boolean>(false);

  const scriptTabs: { key: keyof typeof RAW_SQL_SCRIPTS; label: string; filename: string; desc: string }[] = [
    { key: 'allInOne', label: '1. Complete Monolithic (AGRO_X.sql)', filename: 'AGRO_X.sql', desc: 'All-in-one executable MySQL script including DDL, Triggers, Procedures, Data, and Queries.' },
    { key: 'schema', label: '2. Schema DDL (schema.sql)', filename: 'schema.sql', desc: 'DDL scripts creating database and 7 normalized tables with all PK, FK, and UNIQUE constraints.' },
    { key: 'triggers', label: '3. Triggers DDL (triggers.sql)', filename: 'triggers.sql', desc: 'BEFORE UPDATE trigger trg_update_harvest_status on farm_crops table.' },
    { key: 'procedures', label: '4. Stored Procedures (procedures.sql)', filename: 'procedures.sql', desc: 'Multi-table reporting procedure GetFarmerReport(p_farmer_id).' },
    { key: 'sampleData', label: '5. Sample Data (sample_data.sql)', filename: 'sample_data.sql', desc: 'Realistic Bangladeshi sample records for 5 farmers, 7 farms, crops, pricing, and logs.' },
    { key: 'queries', label: '6. 16 Demo Queries (queries.sql)', filename: 'queries.sql', desc: 'Comprehensive query suite covering joins, subqueries, group by, and aggregate analytics.' }
  ];

  const currentSql = RAW_SQL_SCRIPTS[activeTab];
  const activeTabMeta = scriptTabs.find(t => t.key === activeTab)!;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentSql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSqlFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <FileCode className="w-5 h-5 text-emerald-600" />
            <span>Complete SQL Source Code Repository</span>
          </h2>
          <p className="text-xs text-slate-500">
            Production-ready MySQL 8.x scripts. Run in MySQL Workbench, phpMyAdmin, or MySQL CLI.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={copyToClipboard}
            className="px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-medium text-xs flex items-center space-x-1.5 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Script'}</span>
          </button>

          <button
            onClick={() => downloadSqlFile(activeTabMeta.filename, currentSql)}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs flex items-center space-x-1.5 shadow transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download {activeTabMeta.filename}</span>
          </button>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {scriptTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setCopied(false);
              }}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition flex items-center space-x-1.5 ${
                activeTab === tab.key
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{tab.filename}</span>
            </button>
          ))}
        </div>
        <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-500">
          <strong>Description:</strong> {activeTabMeta.desc}
        </div>
      </div>

      {/* Code Editor Container */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden text-slate-200 font-mono">
        <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-slate-200">{activeTabMeta.filename}</span>
            <span>• utf-8 • MySQL Dialect</span>
          </div>

          <div className="text-[11px] text-slate-400">
            {currentSql.split('\n').length} lines • {(new Blob([currentSql]).size / 1024).toFixed(1)} KB
          </div>
        </div>

        <div className="p-4 overflow-x-auto max-h-[560px]">
          <pre className="text-xs leading-relaxed text-emerald-300">
            {currentSql}
          </pre>
        </div>
      </div>
    </div>
  );
};
