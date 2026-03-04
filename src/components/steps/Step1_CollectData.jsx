import React, { useState, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { ArrowRight, CloudRain, Droplets, Thermometer, Sprout, Map, Wheat, Leaf, UploadCloud } from 'lucide-react';

export default function Step1_CollectData() {
    const { farmData, setFarmData, setCurrentStep, unlockedSteps, setUnlockedSteps } = useAppContext();

    const handleUpdate = (category, field, value) => {
        setFarmData(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [field]: value
            }
        }));
    };

    const handleGenerate = () => {
        // Unlock step 2 and go to it
        if (!unlockedSteps.includes(2)) {
            setUnlockedSteps(prev => [...prev, 2, 3, 4, 5, 6]);
        }
        setCurrentStep(2);
    };

    // Mock auto-fetch
    const handleAutoFetch = () => {
        handleUpdate('weather', 'temperature', 28);
        handleUpdate('weather', 'rainfall', 85);
        handleUpdate('weather', 'humidity', 72);
    };

    const fileInputRef = useRef(null);
    const [fileName, setFileName] = useState("");
    const [selectedCrop, setSelectedCrop] = useState("🌾 Rice");

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
        >
            <div className="mb-6">
                <h2 className="text-3xl font-serif font-bold text-soil mb-2">Tell us about your farm today</h2>
                <p className="text-muted">This information powers all predictions below</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Weather Card */}
                <div className="card border-t-4 border-t-[#B8860B]">
                    <div className="flex items-center gap-2 mb-6">
                        <CloudRain className="w-5 h-5 text-sky-500" />
                        <h3 className="section-header text-xl text-[#B8860B] font-bold">Weather Conditions</h3>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="label-text mb-2 block uppercase tracking-widest text-xs" style={{ letterSpacing: '0.05em' }}>AVERAGE TEMPERATURE (°C)</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range" min="0" max="50"
                                    value={farmData.weather.temperature}
                                    onChange={(e) => handleUpdate('weather', 'temperature', Number(e.target.value))}
                                    className="flex-1 accent-[#B8860B]"
                                />
                                <span className="font-bold text-[#B8860B] w-8 text-right text-lg">{farmData.weather.temperature}°</span>
                            </div>
                        </div>

                        <div>
                            <label className="label-text mb-2 block uppercase tracking-widest text-xs" style={{ letterSpacing: '0.05em' }}>RAINFALL LAST 7 DAYS (MM)</label>
                            <input
                                type="number"
                                value={farmData.weather.rainfall}
                                onChange={(e) => handleUpdate('weather', 'rainfall', Number(e.target.value))}
                                className="input-field"
                            />
                        </div>

                        <div>
                            <label className="label-text mb-2 block uppercase tracking-widest text-xs" style={{ letterSpacing: '0.05em' }}>HUMIDITY (%)</label>
                            <div className="flex items-center gap-4 mb-2">
                                <input
                                    type="number"
                                    value={farmData.weather.humidity}
                                    onChange={(e) => handleUpdate('weather', 'humidity', Number(e.target.value))}
                                    className="input-field w-20"
                                />
                                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-sky-400 transition-all"
                                        style={{ width: `${farmData.weather.humidity}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <p className="text-xs text-muted mb-3">Or click 'Auto-fetch' to pull from weather API</p>
                            <button
                                onClick={handleAutoFetch}
                                className="w-full py-2 px-4 rounded-xl border-2 border-sky-100 text-sky-700 font-medium hover:bg-sky-50 transition-colors flex items-center justify-center gap-2"
                            >
                                🌤 Auto-fetch Weather
                            </button>
                        </div>
                    </div>
                </div>

                {/* Yield Prediction Card */}
                <div className="card border-t-4 border-t-amber-600">
                    <div className="flex items-center gap-2 mb-6">
                        <Wheat className="w-5 h-5 text-amber-600" />
                        <h3 className="section-header text-xl text-amber-900">Yield Prediction</h3>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="label-text mb-2 block">Average Temperature (°C)</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range" min="0" max="50" defaultValue="28"
                                    className="flex-1 accent-red-500"
                                />
                                <span className="font-bold text-red-600 w-8 text-right">28°</span>
                            </div>
                        </div>

                        <div>
                            <label className="label-text mb-2 block">Rainfall last 7 days (mm)</label>
                            <input
                                type="number" defaultValue="0"
                                className="input-field"
                            />
                        </div>

                        <div>
                            <label className="label-text mb-2 block">Humidity (%)</label>
                            <div className="flex items-center gap-4 mb-2">
                                <input
                                    type="number" defaultValue="60"
                                    className="input-field w-20"
                                />
                                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-sky-400 transition-all"
                                        style={{ width: `60%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <p className="text-xs text-muted mb-3">Or click 'Auto-fetch' to pull from weather API</p>
                            <button
                                className="w-full py-2 px-4 rounded-xl border-2 border-sky-100 text-sky-700 font-medium hover:bg-sky-50 transition-colors flex items-center justify-center gap-2"
                            >
                                ☁ Auto-fetch Weather
                            </button>
                        </div>

                        <div className="pt-2">
                            <label className="label-text mb-2 block uppercase tracking-widest text-xs" style={{ letterSpacing: '0.05em' }}>PESTICIDES USED</label>
                            <input type="number" placeholder="0" className="input-field" />
                        </div>

                        <div className="pt-2">
                            <label className="label-text mb-2 block uppercase tracking-widest text-xs" style={{ letterSpacing: '0.05em' }}>AREA FOR YIELD PREDICTION (ACRES)</label>
                            <input type="number" placeholder="0" className="input-field" />
                        </div>
                    </div>
                </div>

                {/* Crop Disease Prediction Card */}
                <div className="card border-t-4 border-t-moss">
                    <div className="flex items-center gap-2 mb-6">
                        <Leaf className="w-5 h-5 text-moss" />
                        <h3 className="section-header text-xl text-green-900">Crop Disease Prediction</h3>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="label-text mb-2 block" style={{ letterSpacing: '0.05em' }}>SELECT CROP</label>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                {['🌾 Rice', '🌽 Maize'].map(cropSelect => (
                                    <button
                                        key={cropSelect}
                                        onClick={() => setSelectedCrop(cropSelect)}
                                        className={`py-2 px-1 rounded-lg border text-center transition-colors ${selectedCrop === cropSelect
                                            ? 'bg-moss text-white border-moss font-medium'
                                            : 'border-gray-200 text-gray-800 hover:bg-gray-50'
                                            }`}
                                    >
                                        {cropSelect}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="label-text mb-2 block" style={{ letterSpacing: '0.05em' }}>UPLOAD CROP IMAGE</label>

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                ref={fileInputRef}
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setFileName(e.target.files[0].name);
                                    }
                                }}
                            />

                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:bg-gray-50 flex flex-col items-center justify-center transition-colors min-h-[140px]"
                            >
                                {!fileName ? (
                                    <>
                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                                            <UploadCloud className="w-6 h-6 text-gray-500" />
                                        </div>
                                        <p className="text-sm font-medium text-gray-700 mb-1">Click to upload or drag & drop</p>
                                        <p className="text-xs text-gray-400">JPG, PNG, WEBP supported</p>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center space-y-2">
                                        <span className="text-green-500 bg-green-50 p-2 rounded-full">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        </span>
                                        <span className="text-sm font-medium text-gray-800">{fileName}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <div className="mt-8 flex flex-col items-center">
                <p className="text-sm font-medium text-moss mb-4 flex items-center gap-2 bg-sage/20 px-4 py-2 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
                    3 of 3 sections complete ✓
                </p>
                <button
                    onClick={handleGenerate}
                    className="btn-primary w-full max-w-md text-lg flex items-center justify-center gap-2 group"
                >
                    Generate Predictions
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

        </motion.div>
    );
}
