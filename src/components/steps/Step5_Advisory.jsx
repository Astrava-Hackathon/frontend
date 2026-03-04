import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle2, AlertTriangle, Droplets, Bug, Sparkles,
    ChevronDown, Globe, IndianRupee
} from 'lucide-react';

const mockAdvisories = [
    {
        id: 1,
        category: 'Fertilizer',
        icon: Sparkles,
        urgency: '🔴 Do Today',
        urgencyCode: 'high',
        title: {
            en: "Apply targeted potassium dressing",
            hi: "लक्षित पोटेशियम ड्रेसिंग लागू करें"
        },
        text: {
            en: "Your soil test shows low potassium levels which is limiting your Maize yield. Apply 20kg/acre of MOP (Muriate of Potash) before the next rain.",
            hi: "आपकी मिट्टी की जांच में पोटेशियम का स्तर कम है जो मक्के की उपज को सीमित कर रहा है। अगली बारिश से पहले 20 किलो/एकड़ MOP डालें।"
        },
        reason: "SHAP analysis indicates Potassium is the largest negative factor (-200 hg/ha impact) dragging down your potential yield.",
        cost: 1200,
        done: false
    },
    {
        id: 2,
        category: 'Pest Control',
        icon: Bug,
        urgency: '🟡 This Week',
        urgencyCode: 'medium',
        title: {
            en: "Spray preventative fungicide",
            hi: "निवारक कवकनाशी का छिड़काव करें"
        },
        text: {
            en: "High humidity this week creates a moderate risk for Leaf Blight. Applying a basic preventative spray now will protect the crop.",
            hi: "इस सप्ताह उच्च आर्द्रता लीफ ब्लाइट के लिए मध्यम जोखिम पैदा करती है। अभी एक बुनियादी निवारक स्प्रे लगाने से फसल की रक्षा होगी।"
        },
        reason: "Disease risk is currently at 65% due to incoming humidity and current temperature profiles.",
        cost: 800,
        done: false
    },
    {
        id: 3,
        category: 'Irrigation',
        icon: Droplets,
        urgency: '🟢 Optional',
        urgencyCode: 'low',
        title: {
            en: "Delay scheduled irrigation",
            hi: "निर्धारित सिंचाई में देरी करें"
        },
        text: {
            en: "There is no need to irrigate right now. Soil moisture is sufficient and rain is expected in 3 days.",
            hi: "अभी सिंचाई की कोई आवश्यकता नहीं है। मिट्टी की नमी पर्याप्त है और 3 दिनों में बारिश होने की उम्मीद है।"
        },
        reason: "Predicted rainfall (+25mm) within the 7-day window covers the vegetation stage requirements.",
        cost: 0,
        done: false
    }
];

export default function Step5_Advisory() {
    const { advisories, setAdvisories } = useAppContext();
    const [lang, setLang] = useState('en');
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        if (advisories.length === 0) setAdvisories(mockAdvisories);
    }, [advisories, setAdvisories]);

    const toggleDone = (id) => {
        setAdvisories(prev =>
            prev.map(a => a.id === id ? { ...a, done: !a.done } : a)
        );
    };

    const getBorderColor = (code) => {
        if (code === 'high') return 'border-l-red-500';
        if (code === 'medium') return 'border-l-amber-500';
        return 'border-l-sage';
    };

    const totalCost = advisories.filter(a => !a.done).reduce((sum, a) => sum + a.cost, 0);
    const pendingCount = advisories.filter(a => !a.done).length;
    const urgentCount = advisories.filter(a => !a.done && a.urgencyCode === 'high').length;
    const totalCount = advisories.length;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 pb-20"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-soil mb-2">Your Action Plan</h2>
                    <p className="text-muted">Personalized recommendations for this week</p>
                </div>

                {/* Language Toggle */}
                <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1 shadow-sm shrink-0">
                    <Globe className="w-4 h-4 text-gray-400 ml-2" />
                    <select
                        value={lang}
                        onChange={(e) => setLang(e.target.value)}
                        className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer pr-4"
                    >
                        <option value="en">English</option>
                        <option value="hi">हिंदी (Hindi)</option>
                    </select>
                </div>
            </div>

            {/* Summary Banner */}
            <div className="bg-moss text-white rounded-2xl p-6 shadow-md flex justify-between items-center sm:hidden">
                <div className="font-bold text-lg">{pendingCount} Actions Left</div>
                <div className="text-sage text-sm">{urgentCount} Urgent</div>
            </div>
            <div className="hidden sm:flex bg-moss text-white rounded-2xl p-6 shadow-md items-center justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="flex items-center gap-8 relative z-10">
                    <div>
                        <div className="text-sage font-bold text-xs uppercase tracking-widest mb-1">Status</div>
                        <div className="text-2xl font-serif font-bold">{pendingCount} actions pending</div>
                    </div>
                    <div className="w-px h-12 bg-white/20" />
                    <div>
                        <div className="text-sage font-bold text-xs uppercase tracking-widest mb-1">Priority</div>
                        <div className="text-lg font-medium flex items-center gap-2">
                            {urgentCount > 0 && <span className="w-3 h-3 rounded-full bg-red-400 animate-pulse" />}
                            {urgentCount} Urgent
                        </div>
                    </div>
                </div>

                <div className="text-right relative z-10">
                    <div className="text-sage font-bold text-xs uppercase tracking-widest mb-1">Est. Action Cost</div>
                    <div className="text-2xl font-serif font-bold flex items-center justify-end gap-1">
                        <IndianRupee className="w-5 h-5" /> {totalCost.toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-4 text-sm font-bold text-gray-500">
                <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-sage transition-all duration-500"
                        style={{ width: `${((totalCount - pendingCount) / totalCount) * 100}%` }}
                    />
                </div>
                <span>{totalCount - pendingCount} of {totalCount} completed</span>
            </div>

            {/* Action Cards List */}
            <div className="space-y-4 mt-6">
                <AnimatePresence>
                    {advisories.map((advisory) => {
                        const Icon = advisory.icon;
                        const isExpanded = expandedId === advisory.id;

                        return (
                            <motion.div
                                key={advisory.id}
                                layoutId={`advisory-${advisory.id}`}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className={`card relative overflow-hidden transition-all duration-300 ${advisory.done
                                        ? 'bg-gray-50 border-gray-200 opacity-60 grayscale-[0.5]'
                                        : `border-l-8 ${getBorderColor(advisory.urgencyCode)}`
                                    }`}
                            >
                                <div className="flex gap-4">
                                    <div className={`p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center ${advisory.done ? 'bg-gray-200 text-gray-500' : 'bg-soil/5 text-soil'}`}>
                                        <Icon className="w-6 h-6" />
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                                                    {advisory.category}
                                                </div>
                                                <h3 className={`text-xl font-bold font-serif mb-2 ${advisory.done ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                                    {advisory.title[lang] || advisory.title.en}
                                                </h3>
                                            </div>

                                            {!advisory.done && (
                                                <div className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap hidden sm:block ${advisory.urgencyCode === 'high' ? 'bg-red-50 text-red-700 border border-red-100' :
                                                        advisory.urgencyCode === 'medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                                            'bg-sage/20 text-green-800 border border-sage/30'
                                                    }`}>
                                                    {advisory.urgency}
                                                </div>
                                            )}
                                        </div>

                                        <p className={`text-gray-600 mb-4 ${advisory.done ? 'line-through' : ''}`}>
                                            {advisory.text[lang] || advisory.text.en}
                                        </p>

                                        {/* Expandable Why section */}
                                        <div className="mb-4">
                                            <button
                                                onClick={() => setExpandedId(isExpanded ? null : advisory.id)}
                                                className="text-sm font-bold text-moss flex items-center gap-1 hover:text-green-800 transition-colors"
                                            >
                                                <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                                Why?
                                            </button>
                                            <AnimatePresence>
                                                {isExpanded && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="bg-sage/10 p-4 rounded-xl mt-3 text-sm text-gray-700 border border-sage/20 flex gap-3">
                                                            <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
                                                            <p>{advisory.reason}</p>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        {/* Bottom Action Row */}
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-100">

                                            <div className="flex items-center gap-4">
                                                {!advisory.done && (
                                                    <div className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap sm:hidden inline-block ${advisory.urgencyCode === 'high' ? 'bg-red-50 text-red-700 border border-red-100' :
                                                            advisory.urgencyCode === 'medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                                                'bg-sage/20 text-green-800 border border-sage/30'
                                                        }`}>
                                                        {advisory.urgency}
                                                    </div>
                                                )}
                                                {advisory.cost > 0 && !advisory.done && (
                                                    <span className="text-sm font-bold text-gray-400 flex items-center gap-1">
                                                        <IndianRupee className="w-3.5 h-3.5" />
                                                        Cost: {advisory.cost}
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                onClick={() => toggleDone(advisory.id)}
                                                className={`flex items-center gap-2 justify-center px-6 py-2 rounded-xl font-bold transition-all text-sm ${advisory.done
                                                        ? 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                                        : 'bg-moss text-white hover:bg-green-700 shadow-md shadow-moss/20'
                                                    }`}
                                            >
                                                <CheckCircle2 className="w-4 h-4" />
                                                {advisory.done ? 'Undo' : 'Mark as Done'}
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

        </motion.div>
    );
}
