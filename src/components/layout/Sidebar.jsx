import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Leaf, CloudRain, AreaChart, Lightbulb, SlidersHorizontal, Bell, WifiOff, Check, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
    { id: 1, label: 'Collect Data', icon: CloudRain },
    { id: 2, label: 'Predictions', icon: AreaChart },
    { id: 3, label: 'Explain AI', icon: Lightbulb },
    { id: 4, label: 'Simulate', icon: SlidersHorizontal },
    { id: 5, label: 'Advisory', icon: Bell },
    { id: 6, label: 'Offline Mode', icon: WifiOff },
];

export default function Sidebar() {
    const { currentStep, setCurrentStep, unlockedSteps, connectivity, setConnectivity } = useAppContext();

    return (
        <div className="w-64 bg-soil text-white hidden md:flex flex-col h-full shrink-0 shadow-xl z-20">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="p-2 bg-moss rounded-xl text-sage">
                    <Leaf className="w-6 h-6" />
                </div>
                <span className="font-serif text-2xl font-bold tracking-wide">AgroMind</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-4 space-y-2">
                {steps.map((step) => {
                    const isActive = currentStep === step.id;
                    const isUnlocked = unlockedSteps.includes(step.id);
                    const isCompleted = isUnlocked && currentStep > step.id;
                    const Icon = step.icon;

                    return (
                        <button
                            key={step.id}
                            onClick={() => isUnlocked && setCurrentStep(step.id)}
                            disabled={!isUnlocked}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left relative ${isActive
                                    ? 'bg-moss text-white shadow-md'
                                    : isUnlocked
                                        ? 'hover:bg-moss/50 text-gray-300'
                                        : 'text-gray-500 opacity-60 cursor-not-allowed'
                                }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute left-0 top-0 bottom-0 w-1 bg-sage rounded-r-full"
                                />
                            )}

                            <div className="flex items-center justify-center w-6 h-6 shrink-0 font-mono text-xs opacity-70">
                                {isCompleted ? <Check className="w-4 h-4 text-sage" /> : `0${step.id}`}
                            </div>

                            <Icon className="w-5 h-5 shrink-0" />

                            <span className="font-medium truncate flex-1">{step.label}</span>

                            {!isUnlocked && <Lock className="w-4 h-4 shrink-0" />}
                        </button>
                    );
                })}
            </nav>

            {/* Footer Settings */}
            <div className="p-6 border-t border-moss/50 mt-auto">
                <div className="flex items-center justify-between p-3 bg-moss/30 rounded-xl">
                    <div className="flex items-center gap-3">
                        <WifiOff className={`w-5 h-5 ${!connectivity.isOnline ? 'text-wheat' : 'text-gray-400'}`} />
                        <span className="text-sm font-medium">Offline Mode</span>
                    </div>
                    <button
                        onClick={() => setConnectivity(prev => ({ ...prev, isOnline: !prev.isOnline }))}
                        className={`w-10 h-6 rounded-full p-1 transition-colors ${!connectivity.isOnline ? 'bg-wheat' : 'bg-gray-600'}`}
                    >
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${!connectivity.isOnline ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                </div>
            </div>
        </div>
    );
}
