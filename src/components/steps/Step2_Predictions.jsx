import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion } from 'framer-motion';

export default function Step2_Predictions() {
    const { farmData, predictions, setPredictions } = useAppContext();
    const [loading, setLoading] = useState(true);
    const [flipped, setFlipped] = useState({ yield: false, disease: false, irrigation: false });

    const handleFlip = (key) => setFlipped(prev => ({ ...prev, [key]: !prev[key] }));

    useEffect(() => {
        if (!predictions) {
            setTimeout(() => {
                setPredictions({
                    yield: {
                        perAcre: 4.2,
                        confidence: 92,
                        factors: [
                            { name: 'Rainfall', impact: 34, type: 'positive' },
                            { name: 'Humidity', impact: 22, type: 'positive' },
                            { name: 'Temperature', impact: -15, type: 'negative' },
                            { name: 'Pesticide usage', impact: 9, type: 'moderate' }
                        ],
                        explanation: 'The predicted yield is higher mainly due to favorable rainfall and humidity levels. Temperature conditions slightly reduce the expected yield but overall crop growth remains positive.',
                        color: 'amber'
                    },
                    disease: {
                        risk: 'MODERATE',
                        value: 0.65,
                        topRisks: [
                            { name: 'Leaf Blight', confidence: 78 },
                            { name: 'Rust', confidence: 42 }
                        ],
                        recommendation: 'Consider early fungicide application',
                        confidence: 85,
                        factors: [
                            { name: 'Temperature', impact: 40, type: 'negative' },
                            { name: 'Recent Rainfall', impact: 15, type: 'moderate' },
                            { name: 'Crop Stage', impact: 10, type: 'positive' }
                        ],
                        explanation: 'Moderate risk primarily driven by recent high temperature trends conducive to fungal development. Recent rainfall acts as a secondary catalyst.',
                        color: 'danger'
                    },
                    irrigation: {
                        needed: false,
                        confidence: 94,
                        nextCheck: 'Re-evaluate in 3 days',
                        factors: [
                            { name: 'Soil Moisture', impact: 55, type: 'positive' },
                            { name: 'Rainfall Forecast', impact: 20, type: 'positive' },
                            { name: 'Evapotranspiration', impact: -5, type: 'negative' }
                        ],
                        explanation: 'Current soil moisture levels are optimal. The upcoming rainfall forecast further solidifies that irrigation is not immediately necessary.',
                        color: 'sky'
                    }
                });
                setLoading(false);
            }, 1000);
        } else {
            setLoading(false);
        }
    }, [predictions, setPredictions]);

    if (loading) {
        return <PredictionsSkeleton />;
    }

    const landArea = farmData?.cropStage?.area || 5;
    const totalYield = (predictions.yield.perAcre * landArea).toFixed(1);

    const getYieldStatus = (perAcre) => {
        if (perAcre < 2) return { text: "⚠️ Low Yield", color: "text-red-700 bg-red-100 border-red-200" };
        if (perAcre >= 2 && perAcre <= 3.5) return { text: "⚖️ Moderate Yield", color: "text-amber-700 bg-amber-100 border-amber-200" };
        return { text: "✅ Good Yield", color: "text-green-700 bg-green-100 border-green-200" };
    };
    const yieldStatus = getYieldStatus(predictions.yield.perAcre);

    const getDiseaseColor = (risk) => {
        if (risk === 'LOW') return { gradient: 'from-green-500 to-green-600', text: 'text-green-700', bg: 'bg-green-100', border: 'border-green-200', hex: '#16a34a' };
        if (risk === 'MODERATE') return { gradient: 'from-orange-400 to-orange-500', text: 'text-orange-700', bg: 'bg-orange-100', border: 'border-orange-200', hex: '#ea580c' };
        return { gradient: 'from-red-500 to-red-600', text: 'text-red-700', bg: 'bg-red-100', border: 'border-red-200', hex: '#dc2626' };
    };
    const diseaseColor = getDiseaseColor(predictions.disease.risk);
    const diseaseProb = Math.round(predictions.disease.value * 100);

    // Filter or pick the top disease risk
    const topDisease = predictions.disease.topRisks[0]?.name || 'Unknown';

    const FactorExplanation = ({ factors, confidence, explanation }) => (
        <div className="flex flex-col h-full w-full bg-slate-50 p-6 rounded-2xl shadow-[inset_0_2px_15px_rgba(0,0,0,0.03)] border border-gray-100">
            <h4 className="text-gray-800 font-bold mb-4 border-b border-gray-200 pb-2 flex justify-between items-center">
                <span>Why this prediction?</span>
                <span className={`text-xs px-2 py-1 rounded bg-white shadow-sm border font-medium ${confidence > 85 ? 'text-green-600 border-green-200' : 'text-amber-600 border-amber-200'}`}>
                    AI Confidence: {confidence}%
                </span>
            </h4>
            <p className="text-xs uppercase tracking-widest text-gray-400 font-medium mb-3">Key Influencing Factors:</p>
            <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                {factors.map((f, i) => {
                    let indicatorColor = 'bg-gray-100 text-gray-700';
                    let arrow = '';
                    if (f.type === 'positive') {
                        indicatorColor = 'bg-green-100 text-green-700 border border-green-200';
                        arrow = '⬆';
                    } else if (f.type === 'negative') {
                        indicatorColor = 'bg-red-100 text-red-700 border border-red-200';
                        arrow = '⬇';
                    } else {
                        indicatorColor = 'bg-amber-100 text-amber-700 border border-amber-200';
                        arrow = '⬆';
                    }
                    return (
                        <div key={i} className="flex justify-between items-center bg-white p-2.5 rounded-lg shadow-sm border border-gray-100 text-sm">
                            <span className="font-medium text-gray-700">{f.name}</span>
                            <span className={`px-2 py-1 rounded-md font-bold text-xs flex items-center gap-1 ${indicatorColor}`}>
                                {arrow} {f.impact > 0 ? `+${f.impact}` : f.impact}%
                            </span>
                        </div>
                    );
                })}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100/50">
                    <p className="text-xs text-blue-900 leading-relaxed font-medium">
                        {explanation}
                    </p>
                </div>
            </div>
        </div>
    );

    const FlipCard = ({ isFlipped, onFlip, frontContent, backContent }) => (
        <div className="relative h-[480px] w-full cursor-pointer group" onClick={onFlip} style={{ perspective: '1000px' }}>
            <motion.div
                className="w-full h-full relative transition-all duration-700 shadow-xl shadow-gray-200/50 rounded-2xl"
                style={{ transformStyle: 'preserve-3d' }}
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
            >
                {/* Front Side */}
                <div className="absolute w-full h-full bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col" style={{ backfaceVisibility: 'hidden' }}>
                    {frontContent}
                    <div className="mt-auto py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-2 text-xs font-semibold text-gray-500 hover:text-gray-700 transition-colors">
                        <span>🔄 Click to see AI explanation.</span>
                    </div>
                </div>

                {/* Back Side */}
                <div className="absolute w-full h-full bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    {backContent}
                    <div className="mt-auto py-3 bg-gray-50/90 border-t border-gray-200 flex items-center justify-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-widest backdrop-blur-sm z-10 transition-colors hover:bg-gray-100">
                        <span>🔄 Click to return to result</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 flex flex-col items-center w-full"
        >
            {/* 1. AI Advisory Engine Badge */}
            <div className="mt-2 mb-2 inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-gray-900 shadow-[0_0_15px_rgba(0,0,0,0.1)] border border-gray-700">
                <span className="text-xs font-bold text-gray-100 tracking-wider">
                    AI Advisory Engine / Powered by ML + Explainable AI
                </span>
            </div>

            {/* 2. Step Title */}
            <div className="w-full text-center md:text-left">
                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Step 02</h2>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Your Farm Predictions</h2>
            </div>

            {/* 3. Farm Snapshot */}
            <div className="w-full bg-gray-50 p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Farm Snapshot</h3>
                <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
                    <div className="flex flex-col items-center justify-center bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                        <span className="text-xl mb-1">🌾</span>
                        <span className="text-xs text-gray-500 font-medium">Crop</span>
                        <span className="text-sm font-bold text-gray-800">{farmData?.cropStage?.cropType || 'Maize'}</span>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                        <span className="text-xl mb-1">🌡</span>
                        <span className="text-xs text-gray-500 font-medium">Temperature</span>
                        <span className="text-sm font-bold text-gray-800">{farmData?.weather?.temperature || 26}°C</span>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                        <span className="text-xl mb-1">🌧</span>
                        <span className="text-xs text-gray-500 font-medium">Rainfall</span>
                        <span className="text-sm font-bold text-gray-800">{farmData?.weather?.rainfall || 120} mm</span>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                        <span className="text-xl mb-1">💧</span>
                        <span className="text-xs text-gray-500 font-medium">Humidity</span>
                        <span className="text-sm font-bold text-gray-800">{farmData?.weather?.humidity || 60}%</span>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                        <span className="text-xl mb-1">🧪</span>
                        <span className="text-xs text-gray-500 font-medium">Pesticide Usage</span>
                        <span className="text-sm font-bold text-gray-800">Moderate</span>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                        <span className="text-xl mb-1">📏</span>
                        <span className="text-xs text-gray-500 font-medium">Land Area</span>
                        <span className="text-sm font-bold text-gray-800">{landArea} Acres</span>
                    </div>
                </div>
                <p className="text-sm text-center text-gray-500 mt-5 font-medium">
                    These conditions were used by the AI model to generate the predictions below.
                </p>
            </div>

            {/* 4. Three Flip Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">

                {/* Expected Yield */}
                <FlipCard
                    isFlipped={flipped.yield}
                    onFlip={() => handleFlip('yield')}
                    frontContent={
                        <div className="flex-1 flex flex-col h-full bg-white">
                            <div className="bg-gradient-to-r from-green-500 to-green-600 p-5 text-white">
                                <h3 className="text-xl font-bold flex items-center justify-center gap-2">🌾 Expected Yield</h3>
                            </div>
                            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                                <div className="mb-4 w-full">
                                    <span className="text-xs uppercase tracking-widest text-gray-500 font-bold block mb-2">Predicted Yield per Acre</span>
                                    <div className="text-4xl font-black text-gray-800">
                                        {predictions.yield.perAcre.toFixed(1)} <span className="text-lg font-bold text-gray-500">tonnes / acre</span>
                                    </div>
                                </div>
                                <div className="w-full h-px bg-gray-100 my-4"></div>
                                <div className="mb-6 w-full">
                                    <span className="text-xs uppercase tracking-widest text-gray-500 font-bold block mb-2">Total Expected Yield</span>
                                    <div className="text-2xl font-bold text-green-700">
                                        {totalYield} tonnes <span className="text-sm text-gray-500">from {landArea} acres</span>
                                    </div>
                                </div>
                                <div className={`inline-flex px-4 py-2 rounded-full text-sm font-bold border shadow-sm ${yieldStatus.color}`}>
                                    {yieldStatus.text}
                                </div>
                                <p className="text-xs mt-auto pt-6 text-gray-500 font-medium leading-relaxed">
                                    Based on current weather conditions and crop inputs, the expected yield is approximately {totalYield} tonnes.
                                </p>
                            </div>
                        </div>
                    }
                    backContent={
                        <div className="h-[calc(100%-48px)]">
                            <FactorExplanation {...predictions.yield} />
                        </div>
                    }
                />

                {/* Crop Disease Risk */}
                <FlipCard
                    isFlipped={flipped.disease}
                    onFlip={() => handleFlip('disease')}
                    frontContent={
                        <div className="flex-1 flex flex-col h-full bg-white">
                            <div className={`bg-gradient-to-r ${diseaseColor.gradient} p-5 text-white w-full`}>
                                <h3 className="text-xl font-bold flex items-center justify-center gap-2 w-full">🦠 Crop Disease Risk</h3>
                            </div>
                            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                                {/* SVG Gauge */}
                                <div className="relative w-40 h-20 overflow-hidden flex flex-col items-center justify-end mb-6">
                                    <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
                                        <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#E5E7EB" strokeWidth="12" strokeLinecap="round" />
                                        <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke={diseaseColor.hex} strokeWidth="12" strokeLinecap="round" strokeDasharray="125.6" strokeDashoffset={125.6 * (1 - predictions.disease.value)} className="transition-all duration-1000 ease-out" />
                                    </svg>
                                    <div className="absolute top-12 text-center w-full mt-2 font-black text-2xl text-gray-800">
                                        {diseaseProb}%
                                    </div>
                                    <div className="absolute top-20 text-center w-full mt-2 font-bold text-xs text-gray-400">
                                        Disease Probability
                                    </div>
                                </div>

                                <div className="mb-4 w-full">
                                    <span className="text-xs uppercase tracking-widest text-gray-500 font-bold block mb-2">Risk Level</span>
                                    <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border ${diseaseColor.bg} ${diseaseColor.text} ${diseaseColor.border}`}>
                                        {predictions.disease.risk}
                                    </div>
                                </div>
                                <div className="w-full h-px bg-gray-100 my-4"></div>
                                <div className="mb-2 w-full mt-auto">
                                    <span className="text-sm text-gray-700 font-bold bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 inline-block w-full">
                                        Primary Risk: {topDisease}
                                    </span>
                                </div>
                            </div>
                        </div>
                    }
                    backContent={
                        <div className="h-[calc(100%-48px)]">
                            <FactorExplanation {...predictions.disease} />
                        </div>
                    }
                />

                {/* Irrigation Status */}
                <FlipCard
                    isFlipped={flipped.irrigation}
                    onFlip={() => handleFlip('irrigation')}
                    frontContent={
                        <div className="flex-1 flex flex-col h-full bg-white">
                            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-5 text-white w-full">
                                <h3 className="text-xl font-bold flex items-center justify-center gap-2 w-full">💧 Irrigation Status</h3>
                            </div>
                            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                                <div className={`w-full py-8 px-4 rounded-xl border-2 shadow-sm ${!predictions.irrigation.needed ? 'bg-gradient-to-b from-green-50 to-green-100 border-green-300 text-green-800' : 'bg-gradient-to-b from-red-50 to-red-100 border-red-300 text-red-800'}`}>
                                    <div className="text-2xl font-black uppercase tracking-wider mb-3 leading-tight">
                                        {!predictions.irrigation.needed ? 'NO IRRIGATION\nNEEDED' : 'IRRIGATION\nREQUIRED'}
                                    </div>
                                    <div className="text-sm font-bold opacity-80 bg-white/50 inline-block px-3 py-1 rounded-full">
                                        Confidence {predictions.irrigation.confidence}%
                                    </div>
                                </div>
                                <div className="w-full h-px bg-gray-100 my-6"></div>
                                <p className="text-sm text-gray-600 font-medium leading-relaxed mt-auto">
                                    Soil moisture and rainfall forecast indicate adequate water availability.
                                </p>
                            </div>
                        </div>
                    }
                    backContent={
                        <div className="h-[calc(100%-48px)]">
                            <FactorExplanation {...predictions.irrigation} />
                        </div>
                    }
                />

            </div>

        </motion.div>
    );
}

function PredictionsSkeleton() {
    return (
        <div className="space-y-8 animate-pulse w-full max-w-6xl mx-auto flex flex-col items-center">
            <div className="h-6 bg-gray-200 rounded-full w-48 mb-2" />
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-2" />
            <div className="h-32 bg-gray-200 rounded-xl w-full" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-80 bg-gray-200 rounded-2xl" />
                ))}
            </div>
        </div>
    );
}
