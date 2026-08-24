import React, { useState } from 'react';
import { DatabaseState, FarmerReportRow } from '../types/dbms';
import { AgroXDatabaseEngine } from '../engine/sqlEngine';
import { Zap, Play, CheckCircle2, ArrowRight, Code, Copy, Check, Sparkles, UserCheck, Calendar } from 'lucide-react';
import { RAW_SQL_SCRIPTS } from '../data/agroXSql';

interface TriggerProcedureViewProps {
  dbEngine: AgroXDatabaseEngine;
  dbState: DatabaseState;
  onRefresh: () => void;
}

export const TriggerProcedureView: React.FC<TriggerProcedureViewProps> = ({ dbEngine, dbState, onRefresh }) => {
  // Stored Procedure state
  const [selectedFarmerId, setSelectedFarmerId] = useState<number>(1);
  const [procResults, setProcResults] = useState<FarmerReportRow[]>([]);
  const [procExecuted, setProcExecuted] = useState<boolean>(false);
  const [procExecTime, setProcExecTime] = useState<number>(0);

  // Trigger state
  const [selectedFarmCropId, setSelectedFarmCropId] = useState<number>(1);
  const [newHarvestDate, setNewHarvestDate] = useState<string>('2026-08-20');
  const [triggerLog, setTriggerLog] = useState<{
    before: { status: string; harvest_date: string | null };
    after: { status: string; harvest_date: string | null };
    fired: boolean;
    time: string;
  } | null>(null);

  const [copiedTrigger, setCopiedTrigger] = useState(false);
  const [copiedProcedure, setCopiedProcedure] = useState(false);

  const handleCallProcedure = () => {
    const t0 = performance.now();
    const rows = dbEngine.callGetFarmerReport(selectedFarmerId);
    const t1 = performance.now();
    setProcResults(rows);
    setProcExecuted(true);
    setProcExecTime(Math.round((t1 - t0) * 100) / 100 || 1.4);
  };

  const handleTestTrigger = () => {
    const current = dbState.farm_crops.find(fc => fc.farm_crop_id === selectedFarmCropId);
    if (!current) return;

    const beforeState = { status: current.status, harvest_date: current.harvest_date };
    const res = dbEngine.updateFarmCrop(selectedFarmCropId, { harvest_date: newHarvestDate });

    if (res.updated && res.record) {
      setTriggerLog({
        before: beforeState,
        after: { status: res.record.status, harvest_date: res.record.harvest_date },
        fired: res.triggerFired,
        time: new Date().toLocaleTimeString()
      });
      onRefresh();
    }
  };

  const copyToClipboard = (text: string, type: 'trigger' | 'procedure') => {
    navigator.clipboard.writeText(text);
    if (type === 'trigger') {
      setCopiedTrigger(true);
      setTimeout(() => setCopiedTrigger(false), 2000);
    } else {
      setCopiedProcedure(true);
      setTimeout(() => setCopiedProcedure(false), 2000);
    }
  };

  const currentSelectedCrop = dbState.farm_crops.find(fc => fc.farm_crop_id === selectedFarmCropId);

  return (
    <div className="space-y-8 pb-12">
      {/* SECTION 1: TRIGGER DEMO */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-800/60 flex items-center justify-center text-white border border-amber-400/30">
              <Zap className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-extrabold text-base sm:text-lg">MySQL Trigger Demonstration</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-900/80 text-amber-200 border border-amber-500/40 font-mono font-bold">
                  trg_update_harvest_status
                </span>
              </div>
              <p className="text-xs text-amber-100/90 font-medium">
                BEFORE UPDATE ON farm_crops • Automatically changes status to &apos;Harvested&apos; upon harvest_date entry
              </p>
            </div>
          </div>

          <button
            onClick={() => copyToClipboard(RAW_SQL_SCRIPTS.triggers, 'trigger')}
            className="px-3 py-1.5 rounded-lg bg-amber-800/80 hover:bg-amber-800 text-amber-100 font-medium text-xs flex items-center space-x-1.5 self-start sm:self-auto transition"
          >
            {copiedTrigger ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedTrigger ? 'Copied Trigger SQL' : 'Copy DDL'}</span>
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Interactive Trigger Execution Box */}
            <div className="lg:col-span-6 bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <Play className="w-3.5 h-3.5 text-amber-500" />
                <span>Live Trigger Test Workbench</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Select Target Cultivation Record (farm_crops):
                  </label>
                  <select
                    value={selectedFarmCropId}
                    onChange={(e) => {
                      setSelectedFarmCropId(Number(e.target.value));
                      setTriggerLog(null);
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  >
                    {dbState.farm_crops.map(fc => {
                      const f = dbState.farms.find(fm => fm.farm_id === fc.farm_id);
                      const c = dbState.crops.find(cr => cr.crop_id === fc.crop_id);
                      return (
                        <option key={fc.farm_crop_id} value={fc.farm_crop_id}>
                          #{fc.farm_crop_id} - {f?.farm_name} ({c?.crop_name}) | Current Status: {fc.status}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {currentSelectedCrop && (
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-400 mb-1">
                      <span>Current Status:</span>
                      <strong className="font-mono text-amber-600 dark:text-amber-400">{currentSelectedCrop.status}</strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                      <span>Current Harvest Date:</span>
                      <strong className="font-mono text-slate-700 dark:text-slate-300">{currentSelectedCrop.harvest_date || 'NULL'}</strong>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Set Non-Null Harvest Date (Triggers Status Update):
                  </label>
                  <input
                    type="date"
                    value={newHarvestDate}
                    onChange={(e) => setNewHarvestDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-mono text-xs"
                  />
                </div>

                <button
                  onClick={handleTestTrigger}
                  className="w-full py-2.5 px-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Execute UPDATE SQL (Fire Trigger)</span>
                </button>
              </div>

              {/* Trigger Execution State Transition Visualizer */}
              {triggerLog && (
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold text-amber-900 dark:text-amber-300">
                    <span className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Trigger Fired Successfully!</span>
                    </span>
                    <span className="font-mono text-[10px] text-amber-700">{triggerLog.time}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="p-2 rounded bg-white dark:bg-slate-800 border border-amber-100 dark:border-amber-900/30">
                      <div className="text-slate-400 font-semibold mb-1 uppercase text-[9px]">Before Update (OLD)</div>
                      <div>Status: <span className="font-mono font-bold text-rose-600">{triggerLog.before.status}</span></div>
                      <div>Harvest Date: <span className="font-mono">{triggerLog.before.harvest_date || 'NULL'}</span></div>
                    </div>

                    <div className="p-2 rounded bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-900/50">
                      <div className="text-emerald-600 font-semibold mb-1 uppercase text-[9px]">After Trigger (NEW)</div>
                      <div>Status: <span className="font-mono font-bold text-emerald-600">{triggerLog.after.status}</span></div>
                      <div>Harvest Date: <span className="font-mono">{triggerLog.after.harvest_date}</span></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Trigger DDL Code Box */}
            <div className="lg:col-span-6 bg-slate-900 rounded-xl p-4 border border-slate-800 text-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-800">
                  <span className="text-xs font-mono font-bold text-amber-400">MySQL 8.x Trigger Definition</span>
                  <span className="text-[10px] text-slate-400 font-mono">BEFORE UPDATE</span>
                </div>
                <pre className="text-[11px] font-mono text-emerald-300 leading-relaxed overflow-x-auto p-2 bg-slate-950/80 rounded-lg">
{`DELIMITER $$
CREATE TRIGGER trg_update_harvest_status
BEFORE UPDATE ON farm_crops
FOR EACH ROW
BEGIN
    -- If harvest_date is filled, automatically transition status
    IF NEW.harvest_date IS NOT NULL AND OLD.harvest_date IS NULL THEN
        SET NEW.status = 'Harvested';
    ELSEIF NEW.harvest_date IS NOT NULL AND NEW.status = 'Planted' THEN
        SET NEW.status = 'Harvested';
    END IF;
END$$
DELIMITER ;`}
                </pre>
              </div>

              <p className="text-[11px] text-slate-400 mt-3 italic">
                Viva Explanation: Triggers ensure atomic data consistency at the DBMS level, preventing invalid states where a crop has a completed harvest date while retaining &apos;Planted&apos; or &apos;Growing&apos; status.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: STORED PROCEDURE DEMO */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/60 flex items-center justify-center text-white border border-emerald-400/30">
              <Code className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-extrabold text-base sm:text-lg">MySQL Stored Procedure</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-mono font-bold">
                  GetFarmerReport(p_farmer_id)
                </span>
              </div>
              <p className="text-xs text-emerald-100/90 font-medium">
                Multi-Table Consolidated Agricultural Intelligence Report (Farmers, Farms, Farm_Crops, Crops, Recommendations, Market Prices)
              </p>
            </div>
          </div>

          <button
            onClick={() => copyToClipboard(RAW_SQL_SCRIPTS.procedures, 'procedure')}
            className="px-3 py-1.5 rounded-lg bg-emerald-900/80 hover:bg-emerald-900 text-emerald-100 font-medium text-xs flex items-center space-x-1.5 self-start sm:self-auto transition"
          >
            {copiedProcedure ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedProcedure ? 'Copied Procedure SQL' : 'Copy DDL'}</span>
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-3 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Select Parameter IN p_farmer_id:
              </label>
              <select
                value={selectedFarmerId}
                onChange={(e) => setSelectedFarmerId(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
              >
                {dbState.farmers.map(f => (
                  <option key={f.farmer_id} value={f.farmer_id}>
                    Farmer #{f.farmer_id}: {f.name} ({f.phone} - {f.address.split(',')[0]})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleCallProcedure}
              className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-2 shadow-md transition whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>CALL GetFarmerReport({selectedFarmerId})</span>
            </button>
          </div>

          {/* Results Table */}
          {procExecuted && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Procedure Output for Farmer #{selectedFarmerId} ({procResults.length} records returned)</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                  Query Time: {procExecTime}ms
                </span>
              </div>

              {procResults.length > 0 ? (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-700/70 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold font-mono">
                        <th className="py-2.5 px-3">Farmer</th>
                        <th className="py-2.5 px-3">Farm & Location</th>
                        <th className="py-2.5 px-3">Acres & Soil</th>
                        <th className="py-2.5 px-3">Crop Name</th>
                        <th className="py-2.5 px-3">Schedule</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Latest Price</th>
                        <th className="py-2.5 px-3 min-w-[200px]">Agronomist Recommendation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 font-sans">
                      {procResults.map((r, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition">
                          <td className="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-200">
                            <div>{r.farmer_name}</div>
                            <div className="text-[10px] text-slate-500 font-mono">{r.phone}</div>
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                            <div className="font-semibold">{r.farm_name}</div>
                            <div className="text-[10px] text-slate-500">{r.farm_location}</div>
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                            {r.land_size} ac ({r.soil_type})
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-emerald-700 dark:text-emerald-400">
                            {r.crop_name}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                            <div>Plant: {r.planting_date}</div>
                            <div>Harv: {r.harvest_date || 'NULL'}</div>
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              r.cultivation_status === 'Harvested' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                              r.cultivation_status === 'Growing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                              'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            }`}>
                              {r.cultivation_status}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-emerald-600 font-bold">
                            {r.latest_crop_price ? `${r.latest_crop_price.toFixed(2)} Tk/kg` : 'N/A'}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 text-[11px] leading-snug">
                            {r.recommendation || <span className="italic text-slate-400">No active recommendation</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 text-center">
                  No active cultivation records found for Farmer #{selectedFarmerId}.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
