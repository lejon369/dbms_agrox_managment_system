import React, { useState } from 'react';
import { Presentation, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Database, Zap, Code, HelpCircle, Award } from 'lucide-react';

export const PresentationView: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const slides = [
    {
      title: 'AGRO-X — Smart Agriculture Management System',
      subtitle: 'DBMS Lab Course Project Defense • MySQL 8.x (InnoDB)',
      tag: 'Slide 1: Title & Overview',
      content: (
        <div className="space-y-6 text-center py-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-300 dark:border-emerald-800">
            <span>University DBMS Lab Final Presentation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            AGRO-X: Smart Agriculture DBMS
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            A comprehensive, normalized relational database management system engineered for precision agricultural management, land parcel tracking, crop cultivation cycles, agronomy recommendations, and wholesale market price analytics in Bangladesh.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left pt-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700">
              <span className="text-slate-400 block text-[10px] font-bold uppercase">Database Engine</span>
              <strong className="text-slate-800 dark:text-slate-100 text-sm">MySQL 8.x</strong>
              <div className="text-emerald-600 font-mono text-[11px] mt-0.5">Engine: InnoDB</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700">
              <span className="text-slate-400 block text-[10px] font-bold uppercase">Defense Date</span>
              <strong className="text-slate-800 dark:text-slate-100 text-sm">22 August 2026</strong>
              <div className="text-amber-600 font-mono text-[11px] mt-0.5">Course Lab Final</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700">
              <span className="text-slate-400 block text-[10px] font-bold uppercase">Requirements</span>
              <strong className="text-slate-800 dark:text-slate-100 text-sm">21/21 Satisfied</strong>
              <div className="text-blue-600 font-mono text-[11px] mt-0.5">100% Teacher Rubric</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Domain Motivation & Entity Architecture',
      subtitle: '7 Normalized Tables in Third Normal Form (3NF)',
      tag: 'Slide 2: Schema Architecture',
      content: (
        <div className="space-y-4 text-xs">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
            Agricultural workflows require strict relational modeling to eliminate data redundancy while supporting complex historical tracking:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
              <strong className="text-emerald-600 block text-sm mb-1 font-mono">1. farmers</strong>
              <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                Primary identity table storing legal name, unique mobile number, verified email, and divisional address.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
              <strong className="text-amber-600 block text-sm mb-1 font-mono">2. farmer_profiles</strong>
              <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                1:1 verification table storing National ID (NID), farming experience years, and total registered acreage.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
              <strong className="text-emerald-600 block text-sm mb-1 font-mono">3. farms</strong>
              <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                Geographical land parcels linked to farmers via 1:M relationship with specific soil types (Loam, Clay, Silt).
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
              <strong className="text-emerald-600 block text-sm mb-1 font-mono">4. crops</strong>
              <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                Master directory of high-yield Bangladeshi crops (Aman Rice, Diamond Potato, BARI Tomato, Wheat, Onion, Mango).
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
              <strong className="text-blue-600 block text-sm mb-1 font-mono">5. farm_crops (M:N)</strong>
              <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                Associative junction table tracking seasonal cultivation cycles, planting/harvest dates, and trigger-driven status.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
              <strong className="text-rose-600 block text-sm mb-1 font-mono">6. recommendations & 7. prices</strong>
              <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                Targeted agronomist advisory logs (1:M with farms) and regional wholesale market price logs (1:M with crops).
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Relational Cardinality & Constraint Enforcement',
      subtitle: 'Strict 1:1, 1:M, and M:N Implementation in MySQL 8.x',
      tag: 'Slide 3: Cardinality & Constraints',
      content: (
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-200 text-amber-900">1:1 Relationship</span>
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">farmers ↔ farmer_profiles</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Enforcement:</strong> <code className="font-mono text-[11px] text-amber-700">farmer_profiles.farmer_id</code> is declared as both a <code className="font-mono text-blue-600">FOREIGN KEY</code> and a <code className="font-mono text-emerald-600">UNIQUE</code> constraint.
              </p>
              <div className="p-2 rounded bg-white dark:bg-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                farmer_id INT NOT NULL UNIQUE
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-200 text-emerald-900">1:M Relationship</span>
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">farmers ↔ farms</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Enforcement:</strong> Standard child FK reference allowing one parent tuple to reference multiple child plots.
              </p>
              <div className="p-2 rounded bg-white dark:bg-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                CONSTRAINT fk_farm_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(farmer_id)
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 space-y-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-200 text-blue-900">M:N Junction</span>
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">farms ↔ crops</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Enforcement:</strong> Associative entity <code className="font-mono text-blue-600">farm_crops</code> with composite unique constraint preventing duplicate schedule records.
              </p>
              <div className="p-2 rounded bg-white dark:bg-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                UNIQUE (farm_id, crop_id, planting_date)
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
            <strong>Referential Integrity:</strong> All foreign keys are configured with <code className="font-mono text-emerald-600">ON DELETE CASCADE ON UPDATE CASCADE</code> to prevent orphaned relational records.
          </div>
        </div>
      )
    },
    {
      title: 'Advanced Database Logic: Trigger & Stored Procedure',
      subtitle: 'Procedural SQL and Event-Driven Transaction Handlers',
      tag: 'Slide 4: Advanced MySQL Logic',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900 text-slate-200 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-amber-400 font-mono text-xs flex items-center space-x-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Trigger: trg_update_harvest_status</span>
              </span>
              <span className="text-[10px] text-slate-400">BEFORE UPDATE</span>
            </div>
            <pre className="text-[10.5px] font-mono text-emerald-300 p-2 rounded bg-slate-950/80 overflow-x-auto leading-relaxed">
{`CREATE TRIGGER trg_update_harvest_status
BEFORE UPDATE ON farm_crops
FOR EACH ROW
BEGIN
  IF NEW.harvest_date IS NOT NULL 
     AND OLD.harvest_date IS NULL THEN
      SET NEW.status = 'Harvested';
  END IF;
END;`}
            </pre>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              <strong>Objective:</strong> Automatically mutates cultivation status to &apos;Harvested&apos; inside the atomic database engine when a farmer logs a completion harvest date.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-slate-200 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-emerald-400 font-mono text-xs flex items-center space-x-1">
                <Code className="w-3.5 h-3.5" />
                <span>Procedure: GetFarmerReport(p_farmer_id)</span>
              </span>
              <span className="text-[10px] text-slate-400">IN PARAMETER</span>
            </div>
            <pre className="text-[10.5px] font-mono text-emerald-300 p-2 rounded bg-slate-950/80 overflow-x-auto leading-relaxed">
{`CREATE PROCEDURE GetFarmerReport(
    IN p_farmer_id INT
)
BEGIN
  SELECT f.name, fm.farm_name, c.crop_name,
         fc.planting_date, fc.status,
         (SELECT cp.price_per_kg ...)
  FROM farmers f
  JOIN farms fm ON f.farmer_id = fm.farmer_id
  JOIN farm_crops fc ON fm.farm_id = fc.farm_id
  JOIN crops c ON fc.crop_id = c.crop_id
  WHERE f.farmer_id = p_farmer_id;
END;`}
            </pre>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              <strong>Objective:</strong> Produces a comprehensive multi-table agricultural intelligence report by aggregating 5 relational entities in a single stored routine.
            </p>
          </div>
        </div>
      )
    },
    {
      title: 'DBMS Lab Viva Defense Preparation Guide',
      subtitle: 'Frequently Asked Questions by University Lab Evaluators',
      tag: 'Slide 5: Viva Defense Q&A',
      content: (
        <div className="space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-white dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">
            <strong className="text-slate-900 dark:text-slate-100 flex items-center space-x-1.5 text-xs mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
              <span>Q1: How did you implement a true 1:1 relationship between Farmers and Profiles?</span>
            </strong>
            <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
              <strong>Answer:</strong> In the <code className="font-mono text-amber-600">farmer_profiles</code> table, we created a foreign key referencing <code className="font-mono text-amber-600">farmers(farmer_id)</code> and placed a <code className="font-mono text-emerald-600">UNIQUE</code> constraint on it. This guarantees that each farmer ID can appear at most once in the profiles table, creating an exact 1:1 cardinality.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">
            <strong className="text-slate-900 dark:text-slate-100 flex items-center space-x-1.5 text-xs mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
              <span>Q2: Why is farm_crops an associative (junction) table?</span>
            </strong>
            <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
              <strong>Answer:</strong> A farm can cultivate many crops across different seasons, and a crop variety can be grown on many farms. In relational modeling, Many-to-Many relationships cannot be stored with simple foreign keys without data duplication. We decomposed M:N into two 1:M relationships via <code className="font-mono text-blue-600">farm_crops</code>.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">
            <strong className="text-slate-900 dark:text-slate-100 flex items-center space-x-1.5 text-xs mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
              <span>Q3: What advantage does a trigger offer over application-level code?</span>
            </strong>
            <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
              <strong>Answer:</strong> Triggers execute directly inside the MySQL transaction engine. Regardless of whether a record is updated via the web frontend, a mobile app, or a direct SQL CLI query, <code className="font-mono text-emerald-600">trg_update_harvest_status</code> guarantees that business rules and data consistency are universally enforced.
            </p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Slide Navigation Header */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Presentation className="w-5 h-5 text-rose-500" />
          <span className="font-bold text-sm text-slate-800 dark:text-slate-100">
            Slide {currentSlide + 1} of {slides.length}
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">• {slides[currentSlide].tag}</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono text-slate-500">
            {currentSlide + 1}/{slides.length}
          </span>

          <button
            onClick={() => setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))}
            disabled={currentSlide === slides.length - 1}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Slide Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl p-6 sm:p-8 min-h-[440px] flex flex-col justify-between">
        <div>
          <div className="mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">
              {slides[currentSlide].title}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
              {slides[currentSlide].subtitle}
            </p>
          </div>

          <div className="py-2">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Slide Footer */}
        <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
          <span>AGRO-X DBMS Presentation • 22 August 2026</span>
          <div className="flex space-x-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition ${
                  currentSlide === idx ? 'bg-emerald-600 w-5' : 'bg-slate-300 dark:bg-slate-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
