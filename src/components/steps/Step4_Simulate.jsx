import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { Save, RotateCcw, ArrowRight, TrendingUp, TrendingDown, Check } from 'lucide-react';

export default function Step4_Simulate() {
    const { farmData, predictions, scenarios, setScenarios } = useAppContext();

    // Base values from Step 1
    const baseInputs = {
        rainfall: farmData.weather.rainfall || 120,
        temperature: farmData.weather.temperature || 26,
        nitrogen: farmData.soil.nitrogen || 45,
        pesticides: 50 // Mock default
    };

    const [inputs, setInputs] = useState(baseInputs);
    const [scenarioName, setScenarioName] = useState("");
    const [simResults, setSimResults] = useState(null);

    // Debounced effect to calculate new predictions
    useEffect(() => {
        const timer = setTimeout(() => {
            // Mock simulation logic based on diffs
            const rainDiff = inputs.rainfall - baseInputs.rainfall;
            const tempDiff = inputs.temperature - baseInputs.temperature;
            const nDiff = inputs.nitrogen - baseInputs.nitrogen;

            const yieldDelta = (rainDiff * 15) - (Math.abs(tempDiff) * 500) + (nDiff * 80);
            const newYield = Math.max(0, (predictions?.yield?.value || 30000) + yieldDelta);
            const yieldPercent = ((newYield - (predictions?.yield?.value || 30000)) / (predictions?.yield?.value || 30000)) * 100;

            let newDisease = 'MODERATE';
            if (inputs.rainfall > 200 || inputs.temperature > 32) newDisease = 'HIGH';
            if (inputs.rainfall < 80 && inputs.temperature < 30 && inputs.pesticides > 80) newDisease = 'LOW';

            setSimResults({
                newYield: Math.round(newYield),
                yieldPercent: yieldPercent.toFixed(1),
                newDisease,
                originalDisease: predictions?.disease?.risk || 'MODERATE',
                originalYield: predictions?.yield?.value || 30000
            });
        }, 300);

        return () => clearTimeout(timer);
    }, [inputs, baseInputs, predictions]);

    const handleReset = () => {
        setInputs(baseInputs);
        setScenarioName("");
    };

    const handleSave = () => {
        if (!scenarioName.trim()) return;
        setScenarios(prev => [{
            id: Date.now(),
            name: scenarioName,
            inputs: { ...inputs },
            results: { ...simResults }
        }, ...prev]);
        setScenarioName("");
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8 flex flex-col h-full"
        >
            <div className="mb-6 shrink-0">
                <h2 className="text-3xl font-serif font-bold text-soil mb-2">What if I change something?</h2>
                <p className="text-muted">Adjust inputs below to see how predictions change</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">

                {/* Left Panel - Controls */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="card flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="section-header text-xl text-soil">Adjust your inputs</h3>
                            <button
                                onClick={handleReset}
                                className="text-sm font-medium text-gray-400 hover:text-gray-700 flex items-center gap-1 transition-colors"
                            >
                                <RotateCcw className="w-4 h-4" /> Reset
                            </button>
                        </div>

                        <div className="space-y-6">
                            <SliderControl
                                label="Rainfall (mm)" min={0} max={500}
                                value={inputs.rainfall}
                                onChange={v => setInputs(p => ({ ...p, rainfall: v }))}
                                color="sky"
                            />
                            <SliderControl
                                label="Temperature (°C)" min={0} max={50}
                                value={inputs.temperature}
                                onChange={v => setInputs(p => ({ ...p, temperature: v }))}
                                color="danger"
                            />
                            <SliderControl
                                label="Nitrogen (mg/kg)" min={0} max={200}
                                value={inputs.nitrogen}
                                onChange={v => setInputs(p => ({ ...p, nitrogen: v }))}
                                color="amber"
                            />
                            <SliderControl
                                label="Pesticides (L/ha)" min={0} max={100}
                                value={inputs.pesticides}
                                onChange={v => setInputs(p => ({ ...p, pesticides: v }))}
                                color="moss"
                            />
                        </div>

                        <div className="mt-10 pt-6 border-t border-gray-100 flex gap-3">
                            <input
                                type="text"
                                placeholder="Name this scenario..."
                                value={scenarioName}
                                onChange={e => setScenarioName(e.target.value)}
                                className="input-field flex-1"
                            />
                            <button
                                onClick={handleSave}
                                disabled={!scenarioName.trim()}
                                className="btn-primary flex items-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Save className="w-5 h-5" /> Save
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Results */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <div className="card flex-1 bg-moss text-white overflow-hidden relative">
                        {/* Background Illustration */}
                        <div className="absolute -right-20 -top-20 opacity-10 blur-xl pointer-events-none">
                            <div className="w-64 h-64 rounded-full bg-white" />
                        </div>

                        <h3 className="text-xl font-serif font-bold text-sage mb-8">Live Simulation Results</h3>

                        {simResults && (
                            <div className="space-y-6 relative z-10">
                                {/* Yield Result Box */}
                                <div className="bg-soil/50 rounded-2xl p-6 border border-white/10">
                                    <div className="text-sage text-sm font-bold uppercase tracking-wider mb-2">Expected Yield</div>
                                    <div className="flex items-end gap-4 mb-2">
                                        <div className="text-4xl font-serif font-bold text-white">
                                            {simResults.newYield.toLocaleString()} <span className="text-xl text-gray-400 font-sans font-normal">hg/ha</span>
                                        </div>
                                    </div>

                                    {/* Delta Indicator */}
                                    <div className={`text-sm font-bold flex items-center gap-2 ${Number(simResults.yieldPercent) >= 0 ? 'text-sage' : 'text-danger'}`}>
                                        <span>{simResults.originalYield.toLocaleString()} → {simResults.newYield.toLocaleString()}</span>
                                        <span className="bg-black/20 px-2 py-1 rounded-md">
                                            {Number(simResults.yieldPercent) >= 0 ? '+' : ''}{simResults.yieldPercent}%
                                        </span>
                                        {Number(simResults.yieldPercent) >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                    </div>
                                </div>

                                {/* Disease & Irrigation Row */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-soil/50 rounded-2xl p-5 border border-white/10">
                                        <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Disease Risk</div>
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 text-xs font-bold rounded-full ${simResults.newDisease === 'LOW' ? 'bg-sage/20 text-sage' :
                                                simResults.newDisease === 'MODERATE' ? 'bg-amber-500/20 text-amber-500' :
                                                    'bg-danger/20 text-danger'
                                                }`}>
                                                {simResults.newDisease}
                                            </span>
                                            {simResults.newDisease !== simResults.originalDisease && (
                                                <span className="text-xs text-gray-400">
                                                    (was {simResults.originalDisease})
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="bg-soil/50 rounded-2xl p-5 border border-white/10">
                                        <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Irrigation Limit</div>
                                        <div className="text-sm font-medium">
                                            {(inputs.rainfall < 100) ? 'Requires water immediately' : 'Current moisture sufficient'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Saved Scenarios Shelf */}
                    {scenarios.length > 0 && (
                        <div className="card">
                            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Saved Scenarios</h4>
                            <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                                {scenarios.map(s => (
                                    <div key={s.id} className="min-w-[200px] border border-gray-100 rounded-xl p-4 bg-gray-50 shrink-0 hover:border-moss/50 transition-colors cursor-pointer group">
                                        <div className="font-bold text-soil mb-3 group-hover:text-moss truncate">{s.name}</div>
                                        <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
                                            <span className="font-medium">{s.results.newYield.toLocaleString()}</span> yield
                                        </div>
                                        <div className={`text-xs font-bold px-2 py-1 rounded inline-block ${Number(s.results.yieldPercent) >= 0 ? 'bg-sage/20 text-green-700' : 'bg-danger/20 text-red-700'
                                            }`}>
                                            {Number(s.results.yieldPercent) >= 0 ? '+' : ''}{s.results.yieldPercent}%
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

function SliderControl({ label, min, max, value, onChange, color }) {
    const getAccentColor = () => {
        switch (color) {
            case 'sky': return 'accent-sky-500';
            case 'danger': return 'accent-red-500';
            case 'amber': return 'accent-amber-500';
            case 'moss': return 'accent-moss';
            default: return 'accent-moss';
        }
    };

    return (
        <div>
            <div className="flex justify-between items-end mb-2">
                <label className="label-text">{label}</label>
                <span className={`font-bold text-lg text-${color === 'moss' ? 'green-800' : color === 'sky' ? 'sky-600' : color === 'danger' ? 'red-600' : 'amber-600'}`}>
                    {value}
                </span>
            </div>
            <input
                type="range" min={min} max={max}
                value={value}
                onChange={e => onChange(Number(e.target.value))}
                className={`w-full ${getAccentColor()}`}
            />
        </div>
    );
}
