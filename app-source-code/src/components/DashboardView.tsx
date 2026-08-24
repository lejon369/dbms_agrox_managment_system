import React, { useState } from 'react';
import { DatabaseState, ViewTab } from '../types/dbms';
import { TEACHER_REQUIREMENTS } from '../data/agroXSql';
import { CheckCircle2, ChevronRight, Filter, Search, Plus, ExternalLink, Sparkles, ArrowRight, ShieldCheck, Zap, Code, Download, FileCode, Presentation } from 'lucide-react';

interface DashboardViewProps {
  dbState: DatabaseState;
  onNavigate: (tab: ViewTab) => void;
  onDownloadZip: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ dbState, onNavigate, onDownloadZip }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['ALL', 'Cardinality', 'Constraints', 'Advanced DBMS', 'Design & Model', 'Code & Delivery'];

  const filteredRequirements = TEACHER_REQUIREMENTS.filter(req => {
    const matchesCat = selectedCategory === 'ALL' || req.category === selectedCategory;
    const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          req.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          req.implementation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* 1-Click Complete Project Submission Package Banner */}
            
         
        

      

      {/* 4-Metric Grid (Clean Minimalism Theme) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div 
          onClick={() => onNavigate('tables')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-emerald-500 hover:shadow-md transition group"
        >
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Farmers</p>
          <p className="text-2xl font-bold mt-1 text-emerald-600">{dbState.farmers.length}</p>
          <p className="text-[10px] text-slate-400 mt-2 italic flex items-center justify-between">
            <span>1:1 Relationship Active</span>
            <span className="text-emerald-600 opacity-0 group-hover:opacity-100 font-bold transition">View →</span>
          </p>
        </div>

        <div 
          onClick={() => onNavigate('tables')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-emerald-500 hover:shadow-md transition group"
        >
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Registered Farms</p>
          <p className="text-2xl font-bold mt-1 text-emerald-600">{dbState.farms.length}</p>
          <p className="text-[10px] text-slate-400 mt-2 italic flex items-center justify-between">
            <span>1:M Cardinality Enforced</span>
            <span className="text-emerald-600 opacity-0 group-hover:opacity-100 font-bold transition">View →</span>
          </p>
        </div>

        <div 
          onClick={() => onNavigate('tables')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-emerald-500 hover:shadow-md transition group"
        >
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Cultivation Records</p>
          <p className="text-2xl font-bold mt-1 text-emerald-600">{dbState.farm_crops.length}</p>
          <p className="text-[10px] text-slate-400 mt-2 italic flex items-center justify-between">
            <span>M:N Junction (Farm_Crops)</span>
            <span className="text-emerald-600 opacity-0 group-hover:opacity-100 font-bold transition">View →</span>
          </p>
        </div>

        <div 
          onClick={() => onNavigate('tables')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-emerald-500 hover:shadow-md transition group"
        >
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Active Recommendations</p>
          <p className="text-2xl font-bold mt-1 text-orange-600">{dbState.recommendations.length}</p>
          <p className="text-[10px] text-slate-400 mt-2 italic flex items-center justify-between">
            <span>FK Constraint Integrity: 100%</span>
            <span className="text-orange-600 opacity-0 group-hover:opacity-100 font-bold transition">View →</span>
          </p>
        </div>
      </section>

      {/* Main Section: Recent Cultivations (M:N Intersection) */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-white">
          <h3 className="font-bold text-slate-800 text-sm flex items-center">
            <span>Recent Farm Cultivations</span>
            <span className="ml-2 font-normal text-slate-400 text-xs">(M:N Intersection)</span>
          </h3>
          <button 
            onClick={() => onNavigate('tables')}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-md font-semibold flex items-center space-x-1 transition shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Record</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Farm Name</th>
                <th className="px-6 py-3">Crop Variety</th>
                <th className="px-6 py-3">Planting Date</th>
                <th className="px-6 py-3">Harvest Date</th>
                <th className="px-6 py-3">Cultivation Status</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {dbState.farm_crops.slice(0, 5).map((fc) => {
                const farm = dbState.farms.find(f => f.farm_id === fc.farm_id);
                const crop = dbState.crops.find(c => c.crop_id === fc.crop_id);

                return (
                  <tr key={fc.farm_crop_id} className="hover:bg-slate-50/70 transition">
                    <td className="px-6 py-3.5 font-medium text-slate-800">
                      <div>{farm?.farm_name || `Farm #${fc.farm_id}`}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{farm?.location}</div>
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-emerald-800">
                      {crop?.crop_name || `Crop #${fc.crop_id}`}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-[11px]">
                      {fc.planting_date}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-[11px]">
                      {fc.harvest_date ? fc.harvest_date : <span className="text-slate-400 italic">NULL (In Field)</span>}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                        fc.status === 'Harvested' ? 'bg-slate-100 text-slate-600' :
                        fc.status === 'Growing' ? 'bg-emerald-100 text-emerald-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {fc.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <button 
                        onClick={() => onNavigate('triggers_procs')}
                        className="text-emerald-600 hover:text-emerald-700 font-bold text-xs hover:underline"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>


    </div>
  );
};
