import React, { useRef } from 'react';
import { Download, ZoomIn, ZoomOut, RotateCcw, GitFork, ShieldCheck, CheckCircle2, FileText, Info } from 'lucide-react';
import { jsPDF } from 'jspdf';

export const ERDiagramView: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  const downloadPdf = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    doc.setFontSize(18);
    doc.setTextColor(24, 60, 40);
    doc.text('AGRO-X — Entity Relationship Diagram (MySQL 8.x)', 15, 18);
    
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text('University DBMS Lab Project | Presentation Date: 22 August 2026 | Cardinality: 1:1, 1:M, M:N', 15, 25);
    
    doc.setDrawColor(46, 125, 50);
    doc.setLineWidth(0.5);

    // Farmers Box
    doc.setFillColor(240, 249, 241);
    doc.roundedRect(15, 35, 60, 50, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(20, 80, 40);
    doc.text('farmers (1)', 18, 42);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(40, 40, 40);
    doc.text('• farmer_id (PK, AI)', 18, 48);
    doc.text('• name (NOT NULL)', 18, 53);
    doc.text('• phone (UNIQUE, NOT NULL)', 18, 58);
    doc.text('• email (UNIQUE)', 18, 63);
    doc.text('• address (NOT NULL)', 18, 68);
    doc.text('• created_at (TIMESTAMP)', 18, 73);

    // Farmer Profiles Box (1:1)
    doc.setFillColor(254, 249, 231);
    doc.roundedRect(85, 35, 60, 50, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(140, 90, 10);
    doc.text('farmer_profiles (1:1)', 88, 42);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(40, 40, 40);
    doc.text('• profile_id (PK, AI)', 88, 48);
    doc.text('• farmer_id (FK, UNIQUE, NOT NULL)', 88, 53);
    doc.text('• nid_number (UNIQUE, NOT NULL)', 88, 58);
    doc.text('• experience_years (INT)', 88, 63);
    doc.text('• total_land (DECIMAL)', 88, 68);
    doc.text('• created_at (TIMESTAMP)', 88, 73);

    // Farms Box (1:M)
    doc.setFillColor(240, 249, 241);
    doc.roundedRect(15, 95, 60, 52, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(20, 80, 40);
    doc.text('farms (M)', 18, 102);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(40, 40, 40);
    doc.text('• farm_id (PK, AI)', 18, 108);
    doc.text('• farmer_id (FK, NOT NULL)', 18, 113);
    doc.text('• farm_name (NOT NULL)', 18, 118);
    doc.text('• location (NOT NULL)', 18, 123);
    doc.text('• land_size (DECIMAL)', 18, 128);
    doc.text('• soil_type (NOT NULL)', 18, 133);
    doc.text('• created_at (TIMESTAMP)', 18, 138);

    // Farm Crops Box (M:N Junction)
    doc.setFillColor(235, 245, 255);
    doc.roundedRect(85, 95, 60, 52, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(20, 70, 140);
    doc.text('farm_crops (M:N Junction)', 88, 102);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(40, 40, 40);
    doc.text('• farm_crop_id (PK, AI)', 88, 108);
    doc.text('• farm_id (FK, NOT NULL)', 88, 113);
    doc.text('• crop_id (FK, NOT NULL)', 88, 118);
    doc.text('• planting_date (DATE, NOT NULL)', 88, 123);
    doc.text('• harvest_date (DATE, NULL)', 88, 128);
    doc.text('• quantity (DECIMAL)', 88, 133);
    doc.text('• status (ENUM)', 88, 138);

    // Crops Box
    doc.setFillColor(240, 249, 241);
    doc.roundedRect(155, 95, 60, 52, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(20, 80, 40);
    doc.text('crops (N)', 158, 102);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(40, 40, 40);
    doc.text('• crop_id (PK, AI)', 158, 108);
    doc.text('• crop_name (UNIQUE, NOT NULL)', 158, 113);
    doc.text('• season (NOT NULL)', 158, 118);
    doc.text('• soil_type (NOT NULL)', 158, 123);
    doc.text('• average_price (DECIMAL)', 158, 128);

    // Recommendations Box
    doc.setFillColor(254, 240, 240);
    doc.roundedRect(155, 35, 60, 50, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(150, 30, 30);
    doc.text('recommendations (M)', 158, 42);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(40, 40, 40);
    doc.text('• recommendation_id (PK, AI)', 158, 48);
    doc.text('• farm_id (FK, NOT NULL)', 158, 53);
    doc.text('• crop_id (FK, NOT NULL)', 158, 58);
    doc.text('• recommendation_text (TEXT)', 158, 63);
    doc.text('• recommended_date (DATETIME)', 158, 68);
    doc.text('• status (ENUM)', 158, 73);

    // Crop Prices Box
    doc.setFillColor(245, 240, 255);
    doc.roundedRect(225, 95, 60, 52, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(90, 40, 140);
    doc.text('crop_prices (M)', 228, 102);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(40, 40, 40);
    doc.text('• price_id (PK, AI)', 228, 108);
    doc.text('• crop_id (FK, NOT NULL)', 228, 113);
    doc.text('• market_name (NOT NULL)', 228, 118);
    doc.text('• price_per_kg (DECIMAL)', 228, 123);
    doc.text('• recorded_at (TIMESTAMP)', 228, 128);

    doc.save('ER_Diagram.pdf');
  };

  const downloadSvg = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = 'ER_Diagram.svg';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const downloadPng = () => {
    if (!svgRef.current) return;
    const svgElement = svgRef.current;
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const blobURL = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 760;
      const context = canvas.getContext('2d');
      if (context) {
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const png = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = png;
        downloadLink.download = 'ER_Diagram.png';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
    };
    image.src = blobURL;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Export Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <GitFork className="w-5 h-5 text-emerald-600" />
            <span>Entity Relationship (ER) Diagram</span>
          </h2>
          <p className="text-xs text-slate-500">
            Crow&apos;s Foot Notation showing 1:1, 1:M, and M:N cardinalities across all 7 MySQL 8.x tables.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={downloadPdf}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs flex items-center space-x-1.5 transition shadow"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Export ER_Diagram.pdf</span>
          </button>

          <button
            onClick={downloadPng}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs flex items-center space-x-1.5 transition shadow"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export ER_Diagram.png</span>
          </button>

          <button
            onClick={downloadSvg}
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-medium text-xs flex items-center space-x-1.5 transition"
          >
            <span>SVG</span>
          </button>
        </div>
      </div>

      {/* SVG Canvas Box */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-md p-4 overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox="0 0 1150 720"
          className="w-full min-w-[1050px] h-auto select-none"
          style={{ background: '#ffffff', fontFamily: 'system-ui, -apple-system, sans-serif' }}
        >
          {/* Header Banner inside SVG */}
          <rect x="0" y="0" width="1150" height="720" fill="#ffffff" />
          <rect x="25" y="20" width="1100" height="50" rx="8" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
          <text x="45" y="45" fontSize="17" fontWeight="bold" fill="#14532d">
            AGRO-X — Smart Agriculture Entity Relationship Diagram (MySQL 8.x)
          </text>
          <text x="45" y="61" fontSize="11" fill="#15803d">
            Crow&apos;s Foot Notation • Cardinality Mapping: 1:1, 1:M, M:N • Target Presentation: 22 August 2026
          </text>

          {/* Relationship Connection Lines */}

          {/* 1. farmers to farmer_profiles (1:1) */}
          <line x1="280" y1="180" x2="410" y2="180" stroke="#047857" strokeWidth="2.5" />
          {/* Crow's Foot: 1 to 1 */}
          <circle cx="288" cy="180" r="3" fill="#047857" />
          <line x1="295" y1="174" x2="295" y2="186" stroke="#047857" strokeWidth="2" />
          <line x1="395" y1="174" x2="395" y2="186" stroke="#047857" strokeWidth="2" />
          <line x1="402" y1="174" x2="402" y2="186" stroke="#047857" strokeWidth="2" />
          <rect x="325" y="166" width="46" height="20" rx="4" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" />
          <text x="333" y="180" fontSize="10" fontWeight="bold" fill="#065f46">1 : 1</text>

          {/* 2. farmers to farms (1:M) */}
          <line x1="160" y1="310" x2="160" y2="400" stroke="#047857" strokeWidth="2.5" />
          {/* Crow's Foot at bottom (M) */}
          <line x1="150" y1="390" x2="160" y2="400" stroke="#047857" strokeWidth="2" />
          <line x1="170" y1="390" x2="160" y2="400" stroke="#047857" strokeWidth="2" />
          <rect x="138" y="342" width="46" height="20" rx="4" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" />
          <text x="146" y="356" fontSize="10" fontWeight="bold" fill="#065f46">1 : M</text>

          {/* 3. farms to farm_crops (1:M) */}
          <line x1="280" y1="510" x2="410" y2="510" stroke="#2563eb" strokeWidth="2.5" />
          {/* Crow's Foot at farm_crops */}
          <line x1="400" y1="500" x2="410" y2="510" stroke="#2563eb" strokeWidth="2" />
          <line x1="400" y1="520" x2="410" y2="510" stroke="#2563eb" strokeWidth="2" />
          <rect x="325" y="498" width="46" height="20" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1" />
          <text x="333" y="512" fontSize="10" fontWeight="bold" fill="#1e40af">1 : M</text>

          {/* 4. crops to farm_crops (1:M) -> resulting in M:N between farms & crops */}
          <line x1="770" y1="510" x2="660" y2="510" stroke="#2563eb" strokeWidth="2.5" />
          {/* Crow's Foot at farm_crops */}
          <line x1="670" y1="500" x2="660" y2="510" stroke="#2563eb" strokeWidth="2" />
          <line x1="670" y1="520" x2="660" y2="510" stroke="#2563eb" strokeWidth="2" />
          <rect x="700" y="498" width="46" height="20" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1" />
          <text x="708" y="512" fontSize="10" fontWeight="bold" fill="#1e40af">M : 1</text>

          {/* 5. crops to crop_prices (1:M) */}
          <line x1="900" y1="400" x2="900" y2="310" stroke="#7c3aed" strokeWidth="2.5" />
          {/* Crow's Foot at crop_prices (top) */}
          <line x1="890" y1="320" x2="900" y2="310" stroke="#7c3aed" strokeWidth="2" />
          <line x1="910" y1="320" x2="900" y2="310" stroke="#7c3aed" strokeWidth="2" />
          <rect x="878" y="342" width="46" height="20" rx="4" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1" />
          <text x="886" y="356" fontSize="10" fontWeight="bold" fill="#5b21b6">1 : M</text>

          {/* 6. farms to recommendations (1:M) */}
          <path d="M 280 440 L 460 290 L 760 200" fill="none" stroke="#e11d48" strokeWidth="2" strokeDasharray="4,4" />
          <rect x="580" y="230" width="70" height="20" rx="4" fill="#fff1f2" stroke="#f43f5e" strokeWidth="1" />
          <text x="588" y="244" fontSize="10" fontWeight="bold" fill="#9f1239">Advisory (1:M)</text>

          {/* ENTITY 1: farmers */}
          <g transform="translate(40, 100)">
            <rect width="240" height="205" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <path d="M 0,8 Q 0,0 8,0 H 232 Q 240,0 240,8 V 34 H 0 Z" fill="#059669" />
            <text x="14" y="23" fontSize="13" fontWeight="bold" fill="#ffffff">farmers</text>
            <text x="180" y="22" fontSize="9" fontWeight="bold" fill="#a7f3d0">ENTITY</text>
            
            <g transform="translate(14, 52)">
              <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#b91c1c">PK  farmer_id</text>
              <text x="140" y="0" fontSize="10" fill="#64748b">INT (AI)</text>

              <text x="0" y="24" fontSize="11" fill="#1e293b">name</text>
              <text x="140" y="24" fontSize="10" fill="#64748b">VARCHAR(100)*</text>

              <text x="0" y="48" fontSize="11" fontWeight="600" fill="#047857">phone [UQ]</text>
              <text x="140" y="48" fontSize="10" fill="#64748b">VARCHAR(20)*</text>

              <text x="0" y="72" fontSize="11" fill="#1e293b">email [UQ]</text>
              <text x="140" y="72" fontSize="10" fill="#64748b">VARCHAR(100)</text>

              <text x="0" y="96" fontSize="11" fill="#1e293b">address</text>
              <text x="140" y="96" fontSize="10" fill="#64748b">VARCHAR(255)*</text>

              <text x="0" y="120" fontSize="11" fill="#64748b">created_at</text>
              <text x="140" y="120" fontSize="10" fill="#64748b">DATETIME</text>
            </g>
          </g>

          {/* ENTITY 2: farmer_profiles (1:1 with farmers) */}
          <g transform="translate(410, 100)">
            <rect width="250" height="205" rx="8" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
            <path d="M 0,8 Q 0,0 8,0 H 242 Q 250,0 250,8 V 34 H 0 Z" fill="#d97706" />
            <text x="14" y="23" fontSize="13" fontWeight="bold" fill="#ffffff">farmer_profiles (1:1)</text>
            <text x="190" y="22" fontSize="9" fontWeight="bold" fill="#fde68a">1:1 REL</text>

            <g transform="translate(14, 52)">
              <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#b91c1c">PK  profile_id</text>
              <text x="140" y="0" fontSize="10" fill="#64748b">INT (AI)</text>

              <text x="0" y="24" fontSize="11" fontWeight="bold" fill="#2563eb">FK  farmer_id [UQ]</text>
              <text x="140" y="24" fontSize="10" fill="#2563eb">INT (1:1 KEY)*</text>

              <text x="0" y="48" fontSize="11" fontWeight="600" fill="#d97706">nid_number [UQ]</text>
              <text x="140" y="48" fontSize="10" fill="#64748b">VARCHAR(30)*</text>

              <text x="0" y="72" fontSize="11" fill="#1e293b">experience_years</text>
              <text x="140" y="72" fontSize="10" fill="#64748b">INT</text>

              <text x="0" y="96" fontSize="11" fill="#1e293b">total_land</text>
              <text x="140" y="96" fontSize="10" fill="#64748b">DECIMAL(10,2)*</text>

              <text x="0" y="120" fontSize="11" fill="#64748b">created_at</text>
              <text x="140" y="120" fontSize="10" fill="#64748b">DATETIME</text>
            </g>
          </g>

          {/* ENTITY 3: recommendations */}
          <g transform="translate(760, 100)">
            <rect width="250" height="205" rx="8" fill="#ffffff" stroke="#e11d48" strokeWidth="2" />
            <path d="M 0,8 Q 0,0 8,0 H 242 Q 250,0 250,8 V 34 H 0 Z" fill="#e11d48" />
            <text x="14" y="23" fontSize="13" fontWeight="bold" fill="#ffffff">recommendations</text>
            <text x="185" y="22" fontSize="9" fontWeight="bold" fill="#fecdd3">ADVISORY</text>

            <g transform="translate(14, 52)">
              <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#b91c1c">PK  recommendation_id</text>
              <text x="140" y="0" fontSize="10" fill="#64748b">INT (AI)</text>

              <text x="0" y="24" fontSize="11" fontWeight="bold" fill="#2563eb">FK  farm_id</text>
              <text x="140" y="24" fontSize="10" fill="#64748b">INT (NOT NULL)</text>

              <text x="0" y="48" fontSize="11" fontWeight="bold" fill="#2563eb">FK  crop_id</text>
              <text x="140" y="48" fontSize="10" fill="#64748b">INT (NOT NULL)</text>

              <text x="0" y="72" fontSize="11" fill="#1e293b">recommendation_text</text>
              <text x="140" y="72" fontSize="10" fill="#64748b">TEXT (NOT NULL)</text>

              <text x="0" y="96" fontSize="11" fill="#64748b">recommended_date</text>
              <text x="140" y="96" fontSize="10" fill="#64748b">DATETIME</text>

              <text x="0" y="120" fontSize="11" fill="#1e293b">status</text>
              <text x="140" y="120" fontSize="10" fill="#64748b">ENUM</text>
            </g>
          </g>

          {/* ENTITY 4: farms */}
          <g transform="translate(40, 400)">
            <rect width="240" height="235" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <path d="M 0,8 Q 0,0 8,0 H 232 Q 240,0 240,8 V 34 H 0 Z" fill="#059669" />
            <text x="14" y="23" fontSize="13" fontWeight="bold" fill="#ffffff">farms (1:M)</text>
            <text x="180" y="22" fontSize="9" fontWeight="bold" fill="#a7f3d0">ENTITY</text>

            <g transform="translate(14, 52)">
              <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#b91c1c">PK  farm_id</text>
              <text x="140" y="0" fontSize="10" fill="#64748b">INT (AI)</text>

              <text x="0" y="24" fontSize="11" fontWeight="bold" fill="#2563eb">FK  farmer_id</text>
              <text x="140" y="24" fontSize="10" fill="#64748b">INT (NOT NULL)</text>

              <text x="0" y="48" fontSize="11" fill="#1e293b">farm_name</text>
              <text x="140" y="48" fontSize="10" fill="#64748b">VARCHAR(150)*</text>

              <text x="0" y="72" fontSize="11" fill="#1e293b">location</text>
              <text x="140" y="72" fontSize="10" fill="#64748b">VARCHAR(150)*</text>

              <text x="0" y="96" fontSize="11" fill="#1e293b">land_size</text>
              <text x="140" y="96" fontSize="10" fill="#64748b">DECIMAL(10,2)*</text>

              <text x="0" y="120" fontSize="11" fill="#1e293b">soil_type</text>
              <text x="140" y="120" fontSize="10" fill="#64748b">VARCHAR(50)*</text>

              <text x="0" y="144" fontSize="11" fill="#64748b">created_at</text>
              <text x="140" y="144" fontSize="10" fill="#64748b">DATETIME</text>
            </g>
          </g>

          {/* ENTITY 5: farm_crops (M:N JUNCTION) */}
          <g transform="translate(410, 400)">
            <rect width="250" height="245" rx="8" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
            <path d="M 0,8 Q 0,0 8,0 H 242 Q 250,0 250,8 V 34 H 0 Z" fill="#2563eb" />
            <text x="14" y="23" fontSize="13" fontWeight="bold" fill="#ffffff">farm_crops (M:N)</text>
            <text x="160" y="22" fontSize="9" fontWeight="bold" fill="#bfdbfe">JUNCTION TABLE</text>

            <g transform="translate(14, 52)">
              <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#b91c1c">PK  farm_crop_id</text>
              <text x="140" y="0" fontSize="10" fill="#64748b">INT (AI)</text>

              <text x="0" y="24" fontSize="11" fontWeight="bold" fill="#2563eb">FK  farm_id</text>
              <text x="140" y="24" fontSize="10" fill="#2563eb">INT (NOT NULL)</text>

              <text x="0" y="48" fontSize="11" fontWeight="bold" fill="#2563eb">FK  crop_id</text>
              <text x="140" y="48" fontSize="10" fill="#2563eb">INT (NOT NULL)</text>

              <text x="0" y="72" fontSize="11" fill="#1e293b">planting_date</text>
              <text x="140" y="72" fontSize="10" fill="#64748b">DATE (NOT NULL)</text>

              <text x="0" y="96" fontSize="11" fill="#d97706">harvest_date</text>
              <text x="140" y="96" fontSize="10" fill="#d97706">DATE (NULLABLE)</text>

              <text x="0" y="120" fontSize="11" fill="#1e293b">quantity</text>
              <text x="140" y="120" fontSize="10" fill="#64748b">DECIMAL(10,2)</text>

              <text x="0" y="144" fontSize="11" fontWeight="bold" fill="#059669">status [TRIGGER]</text>
              <text x="140" y="144" fontSize="10" fill="#059669">ENUM(Auto-Set)</text>

              <text x="0" y="166" fontSize="9.5" fill="#475569" fontStyle="italic">UQ(farm_id, crop_id, planting_date)</text>
            </g>
          </g>

          {/* ENTITY 6: crops */}
          <g transform="translate(770, 400)">
            <rect width="240" height="205" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <path d="M 0,8 Q 0,0 8,0 H 232 Q 240,0 240,8 V 34 H 0 Z" fill="#059669" />
            <text x="14" y="23" fontSize="13" fontWeight="bold" fill="#ffffff">crops</text>
            <text x="180" y="22" fontSize="9" fontWeight="bold" fill="#a7f3d0">MASTER</text>

            <g transform="translate(14, 52)">
              <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#b91c1c">PK  crop_id</text>
              <text x="140" y="0" fontSize="10" fill="#64748b">INT (AI)</text>

              <text x="0" y="24" fontSize="11" fontWeight="600" fill="#047857">crop_name [UQ]</text>
              <text x="140" y="24" fontSize="10" fill="#64748b">VARCHAR(100)*</text>

              <text x="0" y="48" fontSize="11" fill="#1e293b">season</text>
              <text x="140" y="48" fontSize="10" fill="#64748b">VARCHAR(50)*</text>

              <text x="0" y="72" fontSize="11" fill="#1e293b">soil_type</text>
              <text x="140" y="72" fontSize="10" fill="#64748b">VARCHAR(50)*</text>

              <text x="0" y="96" fontSize="11" fill="#1e293b">average_price</text>
              <text x="140" y="96" fontSize="10" fill="#64748b">DECIMAL(10,2)</text>
            </g>
          </g>

          {/* ENTITY 7: crop_prices */}
          <g transform="translate(850, 100)">
            <rect width="250" height="205" rx="8" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
            <path d="M 0,8 Q 0,0 8,0 H 242 Q 250,0 250,8 V 34 H 0 Z" fill="#7c3aed" />
            <text x="14" y="23" fontSize="13" fontWeight="bold" fill="#ffffff">crop_prices (1:M)</text>
            <text x="180" y="22" fontSize="9" fontWeight="bold" fill="#ddd6fe">PRICING</text>

            <g transform="translate(14, 52)">
              <text x="0" y="0" fontSize="11" fontWeight="bold" fill="#b91c1c">PK  price_id</text>
              <text x="140" y="0" fontSize="10" fill="#64748b">INT (AI)</text>

              <text x="0" y="24" fontSize="11" fontWeight="bold" fill="#2563eb">FK  crop_id</text>
              <text x="140" y="24" fontSize="10" fill="#64748b">INT (NOT NULL)</text>

              <text x="0" y="48" fontSize="11" fill="#1e293b">market_name</text>
              <text x="140" y="48" fontSize="10" fill="#64748b">VARCHAR(150)*</text>

              <text x="0" y="72" fontSize="11" fill="#1e293b">price_per_kg</text>
              <text x="140" y="72" fontSize="10" fill="#64748b">DECIMAL(10,2)*</text>

              <text x="0" y="96" fontSize="11" fill="#64748b">recorded_at</text>
              <text x="140" y="96" fontSize="10" fill="#64748b">DATETIME</text>
            </g>
          </g>

          {/* Legend Box at bottom */}
          <rect x="25" y="660" width="1100" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="40" y="684" fontSize="11" fontWeight="bold" fill="#334155">LEGEND:</text>
          <text x="110" y="684" fontSize="11" fill="#b91c1c" fontWeight="bold">■ PK = Primary Key</text>
          <text x="240" y="684" fontSize="11" fill="#2563eb" fontWeight="bold">■ FK = Foreign Key</text>
          <text x="370" y="684" fontSize="11" fill="#047857" fontWeight="bold">■ [UQ] = UNIQUE Constraint</text>
          <text x="540" y="684" fontSize="11" fill="#d97706" fontWeight="bold">■ * = NOT NULL</text>
          <text x="670" y="684" fontSize="11" fill="#475569">Engine: InnoDB | Character Set: utf8mb4</text>
        </svg>
      </div>

      {/* Relational Cardinality Theory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1 flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>1:1 Implementation Rule</span>
          </h3>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mb-1">
            farmers (1) ↔ (1) farmer_profiles
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            In MySQL 8.x, a true 1:1 relationship is established when the foreign key column (<code className="font-mono text-amber-600">farmer_id</code>) in the child table is marked with a <strong>UNIQUE</strong> constraint. This strictly prohibits a farmer from having duplicate verification profiles.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1 flex items-center space-x-1.5">
            <GitFork className="w-4 h-4" />
            <span>1:M Implementation Rule</span>
          </h3>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mb-1">
            farmers (1) ↔ (M) farms
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            A standard 1:M relationship where one farmer entity can own multiple independent farm plots. Also implemented on <code className="font-mono text-emerald-600">crops → crop_prices</code> (time-series price tracking) and <code className="font-mono text-emerald-600">farms → recommendations</code>.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider mb-1 flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>M:N Junction Rule</span>
          </h3>
          <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mb-1">
            farms (M) ↔ (N) crops via farm_crops
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Many-to-many relationships cannot be directly mapped with a single foreign key. AGRO-X uses the associative entity <code className="font-mono text-blue-600">farm_crops</code> containing composite schedule uniqueness <code className="font-mono text-blue-600">UNIQUE(farm_id, crop_id, planting_date)</code>.
          </p>
        </div>
      </div>
    </div>
  );
};
