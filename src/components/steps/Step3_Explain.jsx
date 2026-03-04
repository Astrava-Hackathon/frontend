import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ArrowRight, ArrowLeft } from 'lucide-react';

// Mock SHAP explanation data
const mockExplanations = {
    Yield: {
        baseValue: 30000,
        features: [
            { name: 'Rainfall', value: '+1200', impact: 1200, direction: 'pos' },
            { name: 'Temperature', value: '+400', impact: 400, direction: 'pos' },
            { name: 'Nitrogen', value: '+520', impact: 520, direction: 'pos' },
            { name: 'Potassium', value: '-200', impact: -200, direction: 'neg' },
            { name: 'Soil pH', value: '-80', impact: -80, direction: 'neg' },
        ],
        summary: [
            { text: "Your rainfall (120mm) is ideal for Maize growth", status: "good" },
            { text: "Temperature profile matches optimal historically", status: "good" },
            { text: "Low Potassium is slightly reducing your maximum potential yield", status: "warning" }
        ],
        topFactors: [
            { name: "Rainfall", type: "up" },
            { name: "Nitrogen", type: "up" },
            { name: "Potassium", type: "down" }
        ]
    },
    Disease: {
        baseValue: 40,
        features: [
            { name: 'Humidity', value: '+25', impact: 25, direction: 'pos' }, // Pos means increases risk here
            { name: 'Temperature', value: '+10', impact: 10, direction: 'pos' },
            { name: 'Crop Stage', value: '-5', impact: -5, direction: 'neg' }, // Neg means lowers risk
            { name: 'Rainfall', value: '-12', impact: -12, direction: 'neg' },
        ],
        summary: [
            { text: "High humidity (72%) creates a favorable environment for fungal growth", status: "danger" },
            { text: "Temperatures are in the rapid-spore development range", status: "danger" },
            { text: "Recent dry spells beforehand helped limit spread slightly", status: "good" }
        ],
        topFactors: [
            { name: "Humidity", type: "up" },
            { name: "Temperature", type: "up" },
            { name: "Rainfall", type: "down" }
        ]
    },
    Irrigation: {
        baseValue: 50,
        features: [
            { name: 'Soil Moisture (est)', value: '-40', impact: -40, direction: 'neg' },
            { name: 'Forecast Rain', value: '-30', impact: -30, direction: 'neg' },
            { name: 'Crop Stage Need', value: '+15', impact: 15, direction: 'pos' },
            { name: 'Temperature', value: '+5', impact: 5, direction: 'pos' },
        ],
        summary: [
            { text: "Recent rainfall has kept estimated soil moisture high", status: "good" },
            { text: "Expected rain in the next 3 days reduces immediate need", status: "good" },
            { text: "Vegetative stage requires moderate water, currently fulfilled", status: "good" }
        ],
        topFactors: [
            { name: "Soil Moisture", type: "down" },
            { name: "Forecast Rain", type: "down" },
            { name: "Crop Stage Need", type: "up" }
        ]
    }
};

export default function Step3_Explain() {
    const { explanations, setExplanations } = useAppContext();
    const [activeTab, setActiveTab] = useState('Yield');

    useEffect(() => {
        if (!explanations) setExplanations(mockExplanations);
    }, [explanations, setExplanations]);

    if (!explanations) return null;

    const currentData = explanations[activeTab];
    const maxImpact = Math.max(...currentData.features.map(f => Math.abs(f.impact)));

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
        >
            <div className="mb-6">
                <h2 className="text-3xl font-serif font-bold text-soil mb-2">Why did we predict this?</h2>
                <p className="text-muted">Key factors driving each prediction — powered by SHAP</p>
            </div>

            {/* Tabs */}
            <div className="flex p-1 bg-white rounded-xl shadow-sm border border-gray-100 max-w-md sticky top-0 z-10">
                {['Yield', 'Disease', 'Irrigation'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all relative ${activeTab === tab ? 'text-white' : 'text-gray-500 hover:text-gray-900'
                            }`}
                    >
                        {activeTab === tab && (
                            <motion.div
                                layoutId="explainTabs"
                                className="absolute inset-0 bg-moss rounded-lg"
                            />
                        )}
                        <span className="relative z-10">{tab}</span>
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-5 gap-6"
                >
                    {/* Main Chart Area */}
                    <div className="lg:col-span-3 card flex flex-col">
                        <h3 className="section-header text-lg mb-6 flex items-center justify-between">
                            <span>Impact Analysis</span>
                            <span className="text-sm font-sans font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                                Base Value: {currentData.baseValue}
                            </span>
                        </h3>

                        <div className="flex-1 relative border-l-2 border-gray-200 ml-[120px] py-4">
                            {/* x-axis label */}
                            <div className="absolute -top-4 left-0 -translate-x-1/2 text-xs text-gray-400 font-bold uppercase">Decreases</div>
                            <div className="absolute -top-4 right-0 translate-x-1/2 text-xs text-gray-400 font-bold uppercase">Increases</div>

                            <div className="space-y-6 mt-4 relative">
                                {currentData.features.map((feature, idx) => {
                                    const isPos = feature.direction === 'pos';
                                    // Calculate width percentage relative to max impact
                                    const widthPercent = (Math.abs(feature.impact) / maxImpact) * 100 * 0.8; // 80% to leave room for label

                                    return (
                                        <div key={idx} className="relative flex items-center h-8">
                                            {/* Label */}
                                            <div className="absolute right-[100%] mr-4 w-[110px] text-right font-medium text-sm text-gray-700 truncate" title={feature.name}>
                                                {feature.name}
                                            </div>

                                            {/* Bar Container */}
                                            <div className="absolute w-full flex items-center h-full">
                                                {isPos ? (
                                                    // Positive Bar (Right)
                                                    <div className="h-full w-1/2 flex items-center">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${widthPercent}%` }}
                                                            transition={{ duration: 0.7, delay: idx * 0.1 }}
                                                            className="h-6 bg-sage/80 rounded-r border border-sage z-10"
                                                        />
                                                        <span className="ml-2 text-xs font-bold text-sage">{feature.value}</span>
                                                    </div>
                                                ) : (
                                                    // Negative Bar (Left)
                                                    <div className="h-full w-1/2 flex items-center justify-end absolute left-[-50%]">
                                                        <span className="mr-2 text-xs font-bold text-danger">{feature.value}</span>
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${widthPercent}%` }}
                                                            transition={{ duration: 0.7, delay: idx * 0.1 }}
                                                            className="h-6 bg-danger/80 rounded-l border border-danger z-10"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Center Line Axis */}
                            <div className="absolute top-0 bottom-0 left-0 w-px bg-gray-300 border-r border-dashed border-gray-400" />
                        </div>

                        <div className="mt-8 text-xs text-center text-muted">
                            Bars show how much each factor pushes the prediction from the base value.
                        </div>
                    </div>

                    {/* Right Sidebar Summaries */}
                    <div className="lg:col-span-2 space-y-6 flex flex-col">

                        {/* Top Factors Strip */}
                        <div className="card bg-gray-50 border-gray-200">
                            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">What matters most</h4>
                            <div className="flex flex-col gap-3">
                                {currentData.topFactors.map((factor, i) => (
                                    <div key={i} className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                                        <span className="font-medium text-gray-800">{i + 1}. {factor.name}</span>
                                        {factor.type === 'up'
                                            ? <span className="bg-sage/20 text-green-700 px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1"><ArrowRight className="w-3 h-3 -rotate-45" /> Increases</span>
                                            : <span className="bg-danger/20 text-red-700 px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1"><ArrowRight className="w-3 h-3 rotate-45" /> Decreases</span>
                                        }
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Plain English Summary */}
                        <div className="card flex-1 bg-gradient-to-br from-moss/5 to-sage/5 border-moss/20">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-white rounded-full shadow-sm text-moss">
                                    <Lightbulb className="w-5 h-5" />
                                </div>
                                <h4 className="text-lg font-serif font-bold text-moss">What this means for you</h4>
                            </div>

                            <ul className="space-y-4">
                                {currentData.summary.map((item, i) => (
                                    <li key={i} className="flex gap-3 text-sm">
                                        <span className="shrink-0 mt-0.5">
                                            {item.status === 'good' && '✅'}
                                            {item.status === 'warning' && '⚠️'}
                                            {item.status === 'danger' && '🔴'}
                                        </span>
                                        <span className={`${item.status === 'good' ? 'text-green-800' :
                                                item.status === 'warning' ? 'text-amber-800' : 'text-red-800'
                                            }`}>
                                            {item.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>

                </motion.div>
            </AnimatePresence>

        </motion.div>
    );
}
