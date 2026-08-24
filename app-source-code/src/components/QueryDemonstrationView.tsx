import React, { useState } from 'react';
import { DEMO_QUERIES } from '../data/agroXSql';
import { AgroXDatabaseEngine, QueryResult } from '../engine/sqlEngine';
import { Terminal, Play, CheckCircle2, Clock, Sparkles, Filter, AlertCircle, Copy, Check } from 'lucide-react';
import { DemoQuery } from '../types/dbms';

interface QueryDemonstrationViewProps {
  dbEngine: AgroXDatabaseEngine;
  onRefresh: () => void;
}

export const QueryDemonstrationView: React.FC<QueryDemonstrationViewProps> = ({ dbEngine, onRefresh }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [customSql, setCustomSql] = useState<string>('SELECT f.name, fm.farm_name, fm.location, fm.land_size\nFROM farmers f\nJOIN farms fm ON f.farmer_id = fm.farmer_id\nORDER BY fm.land_size DESC;');
  const [activeResults, setActiveResults] = useState<{ [queryId: number]: QueryResult }>({});
  const [customResult, setCustomResult] = useState<QueryResult | null>(null);
  const [copiedQueryId, setCopiedQueryId] = useState<number | null>(null);

  const categories = ['ALL', 'DQL (Data Query)', 'Filtering', 'Sorting', 'Joins', 'Aggregation', 'Subqueries', 'Relational Analytics', 'Stored Procedure', 'Trigger Test', 'DML (Data Manipulation)'];

  const filteredQueries = DEMO_QUERIES.filter(q => {
    return selectedCategory === 'ALL' || q.category === selectedCategory;
  });

  const handleRunDemoQuery = (q: DemoQuery) => {
    const res = dbEngine.executeSql(q.sql);
    setActiveResults(prev => ({ ...prev, [q.id]: res }));
    onRefresh();
  };

  const handleRunCustomSql = () => {
    if (!customSql.trim()) return;
    const res = dbEngine.executeSql(customSql);
    setCustomResult(res);
    onRefresh();
  };

  const copySql = (id: number, sql: string) => {
    navigator.clipboard.writeText(sql);
    setCopiedQueryId(id);
    setTimeout(() => setCopiedQueryId(null), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <Terminal className="w-5 h-5 text-purple-600" />
            <span>16 Teacher Demonstration Queries</span>
          </h2>
          <p className="text-xs text-slate-500">
            Interactive suite verifying SELECT, WHERE, ORDER BY, INNER/LEFT JOINs, GROUP BY, Aggregates, Subqueries, Stored Procedures, and Triggers.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-1.5 overflow-x-auto text-xs scrollbar-none">
          <Filter className="w-3.5 h-3.5 text-slate-400 mr-1 flex-shrink-0" />
          {categories.slice(0, 5).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-full font-medium whitespace-nowrap transition text-[11px] ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* CUSTOM SQL TERMINAL */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden text-slate-100">
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            <span className="text-xs font-mono text-slate-400 ml-2">MySQL 8.x Interactive Console • agro_x_db</span>
          </div>

          <button
            onClick={handleRunCustomSql}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow transition"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Execute SQL</span>
          </button>
        </div>

        <div className="p-4 space-y-3">
          <textarea
            rows={3}
            value={customSql}
            onChange={(e) => setCustomSql(e.target.value)}
            placeholder="Type any valid SQL query (e.g. SELECT * FROM farmers; or CALL GetFarmerReport(1);)..."
            className="w-full bg-slate-950/70 text-emerald-300 font-mono text-xs p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
          />

          {customResult && (
            <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
              <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
                <span className={customResult.success ? 'text-emerald-400' : 'text-rose-400'}>
                  {customResult.message}
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{customResult.executionTimeMs}ms</span>
                </span>
              </div>

              {customResult.success && customResult.rows.length > 0 && (
                <div className="overflow-x-auto rounded-lg border border-slate-800 max-h-64">
                  <table className="w-full text-left text-[11px] font-mono border-collapse bg-slate-950/60">
                    <thead>
                      <tr className="bg-slate-800 text-slate-300 border-b border-slate-700">
                        {customResult.columns.map(col => (
                          <th key={col} className="py-2 px-3 whitespace-nowrap">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200">
                      {customResult.rows.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-800/40">
                          {customResult.columns.map(col => (
                            <td key={col} className="py-1.5 px-3 whitespace-nowrap">
                              {r[col] === null ? <span className="text-slate-500 italic font-sans">NULL</span> : String(r[col])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 16 PRECONFIGURED DEMO QUERIES */}
      <div className="space-y-4">
        {filteredQueries.map((q) => {
          const res = activeResults[q.id];

          return (
            <div key={q.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300">
                      #{q.id}
                    </span>
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">{q.title}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                      {q.category}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 self-start sm:self-auto">
                    <button
                      onClick={() => copySql(q.id, q.sql)}
                      className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded transition"
                      title="Copy SQL Query"
                    >
                      {copiedQueryId === q.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleRunDemoQuery(q)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Query</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {q.explanation}
                </p>

                {/* SQL Code Block */}
                <pre className="p-3 bg-slate-900 text-emerald-300 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
                  {q.sql}
                </pre>

                {/* Output Table if executed */}
                {res && (
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center space-x-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Execution Output ({res.rows.length} rows)</span>
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                        {res.executionTimeMs}ms
                      </span>
                    </div>

                    {res.rows.length > 0 ? (
                      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 max-h-56">
                        <table className="w-full text-left text-xs border-collapse font-sans">
                          <thead>
                            <tr className="bg-slate-100 dark:bg-slate-700/70 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold font-mono text-[11px]">
                              {res.columns.map(col => (
                                <th key={col} className="py-2 px-3 whitespace-nowrap">{col}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 font-mono text-[11px]">
                            {res.rows.map((r, i) => (
                              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                                {res.columns.map(col => (
                                  <td key={col} className="py-1.5 px-3 whitespace-nowrap text-slate-700 dark:text-slate-300">
                                    {r[col] === null ? (
                                      <span className="text-slate-400 italic font-sans">NULL</span>
                                    ) : (
                                      String(r[col])
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="p-3 rounded bg-slate-50 dark:bg-slate-900 text-xs text-slate-500 italic">
                        {res.message || '0 rows in set.'}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
