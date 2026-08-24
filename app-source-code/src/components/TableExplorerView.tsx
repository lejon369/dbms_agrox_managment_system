import React, { useState } from 'react';
import { DatabaseState } from '../types/dbms';
import { AgroXDatabaseEngine } from '../engine/sqlEngine';
import { Plus, Search, Trash2, Key, Link as LinkIcon, Sparkles, Check, AlertCircle, Code } from 'lucide-react';

interface TableExplorerViewProps {
  dbEngine: AgroXDatabaseEngine;
  dbState: DatabaseState;
  onRefresh: () => void;
}

type TableKey = keyof DatabaseState;

export const TableExplorerView: React.FC<TableExplorerViewProps> = ({ dbEngine, dbState, onRefresh }) => {
  const [activeTable, setActiveTable] = useState<TableKey>('farmers');
  const [search, setSearch] = useState<string>('');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showSchemaModal, setShowSchemaModal] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form states for adding records
  const [farmerForm, setFarmerForm] = useState({ name: '', phone: '', email: '', address: '' });
  const [profileForm, setProfileForm] = useState({ farmer_id: 1, nid_number: '', experience_years: 5, total_land: 5.0 });
  const [farmForm, setFarmForm] = useState({ farmer_id: 1, farm_name: '', location: '', land_size: 4.5, soil_type: 'Clay Loam' });
  const [cropForm, setCropForm] = useState({ crop_name: '', season: 'Winter', soil_type: 'Alluvial Loam', average_price: 40.0 });
  const [farmCropForm, setFarmCropForm] = useState({ farm_id: 1, crop_id: 1, planting_date: '2026-08-15', harvest_date: '', quantity: 3000, status: 'Planted' as const });
  const [recForm, setRecForm] = useState({ farm_id: 1, crop_id: 1, recommendation_text: '', status: 'Pending' as const });
  const [priceForm, setPriceForm] = useState({ crop_id: 1, market_name: '', price_per_kg: 35.0 });

  const tableList: { key: TableKey; label: string; badge: string; rel: string }[] = [
    { key: 'farmers', label: '1. farmers', badge: 'Primary Entity', rel: '1:1 with profiles, 1:M with farms' },
    { key: 'farmer_profiles', label: '2. farmer_profiles', badge: '1:1 Relationship', rel: 'UNIQUE FK farmer_id' },
    { key: 'farms', label: '3. farms', badge: '1:M Relationship', rel: 'FK farmer_id' },
    { key: 'crops', label: '4. crops', badge: 'Master Crop List', rel: 'Referenced by farm_crops, prices, recs' },
    { key: 'farm_crops', label: '5. farm_crops', badge: 'M:N Junction Table', rel: 'Farms (M) <-> (N) Crops + Trigger Target' },
    { key: 'recommendations', label: '6. recommendations', badge: '1:M Advisory', rel: 'FK farm_id, FK crop_id' },
    { key: 'crop_prices', label: '7. crop_prices', badge: '1:M Price Log', rel: 'FK crop_id (Time-Series Market Rates)' }
  ];

  const currentRows = dbState[activeTable] || [];
  const filteredRows = currentRows.filter((r: any) => {
    return Object.values(r).some(val => 
      String(val).toLowerCase().includes(search.toLowerCase())
    );
  });

  const columns = currentRows.length > 0 ? Object.keys(currentRows[0]) : [];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    let res: { success: boolean; error?: string } = { success: false };

    switch (activeTable) {
      case 'farmers':
        res = dbEngine.insertFarmer({
          name: farmerForm.name,
          phone: farmerForm.phone,
          email: farmerForm.email || null,
          address: farmerForm.address
        });
        break;
      case 'farmer_profiles':
        res = dbEngine.insertFarmerProfile({
          farmer_id: Number(profileForm.farmer_id),
          nid_number: profileForm.nid_number,
          experience_years: Number(profileForm.experience_years),
          total_land: Number(profileForm.total_land)
        });
        break;
      case 'farms':
        res = dbEngine.insertFarm({
          farmer_id: Number(farmForm.farmer_id),
          farm_name: farmForm.farm_name,
          location: farmForm.location,
          land_size: Number(farmForm.land_size),
          soil_type: farmForm.soil_type
        });
        break;
      case 'farm_crops':
        res = dbEngine.insertFarmCrop({
          farm_id: Number(farmCropForm.farm_id),
          crop_id: Number(farmCropForm.crop_id),
          planting_date: farmCropForm.planting_date,
          harvest_date: farmCropForm.harvest_date || null,
          quantity: Number(farmCropForm.quantity),
          status: farmCropForm.status
        });
        break;
      case 'recommendations':
        res = dbEngine.insertRecommendation({
          farm_id: Number(recForm.farm_id),
          crop_id: Number(recForm.crop_id),
          recommendation_text: recForm.recommendation_text,
          status: recForm.status
        });
        break;
      case 'crop_prices':
        res = dbEngine.insertCropPrice({
          crop_id: Number(priceForm.crop_id),
          market_name: priceForm.market_name,
          price_per_kg: Number(priceForm.price_per_kg)
        });
        break;
      default:
        res = { success: true };
    }

    if (res.success) {
      setSuccessMsg(`Record successfully inserted into '${activeTable}' table.`);
      setShowAddModal(false);
      onRefresh();
    } else {
      setErrorMsg(res.error || 'Constraint check failed.');
    }
  };

  const handleDelete = (idKey: string, idVal: number) => {
    if (window.confirm(`Are you sure you want to delete record where ${idKey} = ${idVal}?`)) {
      const sql = `DELETE FROM ${activeTable} WHERE ${idKey} = ${idVal};`;
      const res = dbEngine.executeSql(sql);
      if (res.success) {
        setSuccessMsg(`Record deleted successfully.`);
        onRefresh();
      } else {
        setErrorMsg(res.message || 'Failed to delete record.');
      }
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Table Navigation Header */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {tableList.map(tbl => (
            <button
              key={tbl.key}
              onClick={() => {
                setActiveTable(tbl.key);
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`px-3.5 py-2 rounded-lg font-medium text-xs flex items-center space-x-2 transition ${
                activeTable === tbl.key
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <span>{tbl.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                activeTable === tbl.key ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
              }`}>
                {dbState[tbl.key].length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Alerts */}
      {errorMsg && (
        <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl p-3.5 flex items-start space-x-3 text-rose-800 dark:text-rose-300 text-xs">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">MySQL Constraint Violation:</span> {errorMsg}
          </div>
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-xl p-3.5 flex items-start space-x-3 text-emerald-800 dark:text-emerald-300 text-xs">
          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Execution Success:</span> {successMsg}
          </div>
        </div>
      )}

      {/* Main Table Container */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        {/* Controls Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <h2 className="font-bold text-base text-slate-800 dark:text-slate-100 flex items-center space-x-2 font-mono">
              <TableKeyIcon table={activeTable} />
              <span>{activeTable}</span>
            </h2>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              {tableList.find(t => t.key === activeTable)?.badge}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={`Search in ${activeTable}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-emerald-500 w-44 sm:w-56"
              />
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs flex items-center space-x-1 shadow transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Insert Record</span>
            </button>
          </div>
        </div>

        {/* Relational Info Banner */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <LinkIcon className="w-3.5 h-3.5 text-emerald-600" />
            <span>Relational Cardinality: <strong>{tableList.find(t => t.key === activeTable)?.rel}</strong></span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">Engine: InnoDB | Rows: {filteredRows.length}</span>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold font-mono">
                {columns.map(col => (
                  <th key={col} className="py-2.5 px-3 whitespace-nowrap">
                    <span className="flex items-center space-x-1">
                      {col.endsWith('_id') && col.startsWith(activeTable.slice(0, 4)) ? (
                        <Key className="w-3 h-3 text-red-500" title="Primary Key" />
                      ) : col.endsWith('_id') ? (
                        <LinkIcon className="w-3 h-3 text-blue-500" title="Foreign Key" />
                      ) : null}
                      <span>{col}</span>
                    </span>
                  </th>
                ))}
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 font-sans">
              {filteredRows.map((row: any, idx) => {
                const primaryKeyCol = columns[0];
                const primaryKeyVal = row[primaryKeyCol];

                return (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition">
                    {columns.map(col => (
                      <td key={col} className="py-2.5 px-3 whitespace-nowrap text-slate-700 dark:text-slate-300 font-mono text-[11px]">
                        {row[col] === null ? (
                          <span className="text-slate-400 italic font-sans">NULL</span>
                        ) : col === 'status' ? (
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            row[col] === 'Harvested' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                            row[col] === 'Growing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                            row[col] === 'Planted' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                            'bg-slate-100 text-slate-800'
                          }`}>
                            {row[col]}
                          </span>
                        ) : (
                          String(row[col])
                        )}
                      </td>
                    ))}
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleDelete(primaryKeyCol, primaryKeyVal)}
                        className="p-1 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-rose-600 rounded transition"
                        title={`Delete ${primaryKeyCol}=${primaryKeyVal}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insert Record Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-base text-slate-800 dark:text-slate-100 flex items-center space-x-2 font-mono">
                <Plus className="w-4 h-4 text-emerald-600" />
                <span>INSERT INTO {activeTable}</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3.5 text-xs">
              {activeTable === 'farmers' && (
                <>
                  <div>
                    <label className="block font-semibold mb-1">Name (NOT NULL):</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariqul Islam"
                      value={farmerForm.name}
                      onChange={(e) => setFarmerForm({ ...farmerForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Phone (UNIQUE, NOT NULL):</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +8801729887766"
                      value={farmerForm.phone}
                      onChange={(e) => setFarmerForm({ ...farmerForm, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Email (UNIQUE, Optional):</label>
                    <input
                      type="email"
                      placeholder="e.g. tariqul@agrix.bd"
                      value={farmerForm.email}
                      onChange={(e) => setFarmerForm({ ...farmerForm, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Address (NOT NULL):</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Village: Mohanpur, Rajshahi"
                      value={farmerForm.address}
                      onChange={(e) => setFarmerForm({ ...farmerForm, address: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </>
              )}

              {activeTable === 'farmer_profiles' && (
                <>
                  <div>
                    <label className="block font-semibold mb-1">Farmer ID (FOREIGN KEY, UNIQUE 1:1):</label>
                    <select
                      value={profileForm.farmer_id}
                      onChange={(e) => setProfileForm({ ...profileForm, farmer_id: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    >
                      {dbState.farmers.map(f => (
                        <option key={f.farmer_id} value={f.farmer_id}>
                          #{f.farmer_id} - {f.name} ({f.phone})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">NID Number (UNIQUE, NOT NULL):</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 19908079685748392"
                      value={profileForm.nid_number}
                      onChange={(e) => setProfileForm({ ...profileForm, nid_number: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Experience (Years):</label>
                      <input
                        type="number"
                        value={profileForm.experience_years}
                        onChange={(e) => setProfileForm({ ...profileForm, experience_years: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Total Land (Acres):</label>
                      <input
                        type="number"
                        step="0.01"
                        value={profileForm.total_land}
                        onChange={(e) => setProfileForm({ ...profileForm, total_land: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTable === 'farms' && (
                <>
                  <div>
                    <label className="block font-semibold mb-1">Farmer Owner (FOREIGN KEY):</label>
                    <select
                      value={farmForm.farmer_id}
                      onChange={(e) => setFarmForm({ ...farmForm, farmer_id: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    >
                      {dbState.farmers.map(f => (
                        <option key={f.farmer_id} value={f.farmer_id}>
                          #{f.farmer_id} - {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Farm Name (NOT NULL):</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Padma Gold Farm"
                      value={farmForm.farm_name}
                      onChange={(e) => setFarmForm({ ...farmForm, farm_name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Location (NOT NULL):</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Monakosha, Chapainawabganj"
                      value={farmForm.location}
                      onChange={(e) => setFarmForm({ ...farmForm, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Land Size (Acres):</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={farmForm.land_size}
                        onChange={(e) => setFarmForm({ ...farmForm, land_size: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Soil Type:</label>
                      <input
                        type="text"
                        required
                        value={farmForm.soil_type}
                        onChange={(e) => setFarmForm({ ...farmForm, soil_type: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTable === 'farm_crops' && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Farm (FK):</label>
                      <select
                        value={farmCropForm.farm_id}
                        onChange={(e) => setFarmCropForm({ ...farmCropForm, farm_id: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      >
                        {dbState.farms.map(f => (
                          <option key={f.farm_id} value={f.farm_id}>
                            #{f.farm_id} - {f.farm_name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Crop (FK):</label>
                      <select
                        value={farmCropForm.crop_id}
                        onChange={(e) => setFarmCropForm({ ...farmCropForm, crop_id: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      >
                        {dbState.crops.map(c => (
                          <option key={c.crop_id} value={c.crop_id}>
                            #{c.crop_id} - {c.crop_name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Planting Date (DATE):</label>
                      <input
                        type="date"
                        required
                        value={farmCropForm.planting_date}
                        onChange={(e) => setFarmCropForm({ ...farmCropForm, planting_date: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Harvest Date (Optional):</label>
                      <input
                        type="date"
                        value={farmCropForm.harvest_date}
                        onChange={(e) => setFarmCropForm({ ...farmCropForm, harvest_date: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Yield Quantity (kg):</label>
                      <input
                        type="number"
                        value={farmCropForm.quantity}
                        onChange={(e) => setFarmCropForm({ ...farmCropForm, quantity: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Initial Status:</label>
                      <select
                        value={farmCropForm.status}
                        onChange={(e) => setFarmCropForm({ ...farmCropForm, status: e.target.value as any })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      >
                        <option value="Planted">Planted</option>
                        <option value="Growing">Growing</option>
                        <option value="Harvested">Harvested</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {activeTable === 'crop_prices' && (
                <>
                  <div>
                    <label className="block font-semibold mb-1">Crop (FOREIGN KEY):</label>
                    <select
                      value={priceForm.crop_id}
                      onChange={(e) => setPriceForm({ ...priceForm, crop_id: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    >
                      {dbState.crops.map(c => (
                        <option key={c.crop_id} value={c.crop_id}>
                          #{c.crop_id} - {c.crop_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Market Name (NOT NULL):</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Karwan Bazar, Dhaka"
                      value={priceForm.market_name}
                      onChange={(e) => setPriceForm({ ...priceForm, market_name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Price Per KG (BDT):</label>
                    <input
                      type="number"
                      step="0.5"
                      required
                      value={priceForm.price_per_kg}
                      onChange={(e) => setPriceForm({ ...priceForm, price_per_kg: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </>
              )}

              {activeTable === 'recommendations' && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1">Farm (FK):</label>
                      <select
                        value={recForm.farm_id}
                        onChange={(e) => setRecForm({ ...recForm, farm_id: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      >
                        {dbState.farms.map(f => (
                          <option key={f.farm_id} value={f.farm_id}>
                            #{f.farm_id} - {f.farm_name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Crop (FK):</label>
                      <select
                        value={recForm.crop_id}
                        onChange={(e) => setRecForm({ ...recForm, crop_id: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                      >
                        {dbState.crops.map(c => (
                          <option key={c.crop_id} value={c.crop_id}>
                            #{c.crop_id} - {c.crop_name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Recommendation Text (NOT NULL):</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="e.g. Apply zinc sulphate in alluvial soil before tillering stage."
                      value={recForm.recommendation_text}
                      onChange={(e) => setRecForm({ ...recForm, recommendation_text: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </>
              )}

              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow"
                >
                  Execute INSERT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const TableKeyIcon: React.FC<{ table: TableKey }> = ({ table }) => {
  return <span className="text-emerald-600 font-mono text-sm">#</span>;
};
