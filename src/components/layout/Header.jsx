import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { CloudRain, CloudSun, CloudFog, Wifi, WifiOff } from 'lucide-react';

const stepNames = {
    1: "Tell us about your farm today",
    2: "Your Farm Predictions",
    3: "Why did we predict this?",
    4: "What if I change something?",
    5: "Your Action Plan",
    6: "Works Even Without Internet"
};

export default function Header() {
    const { currentStep, connectivity, farmData } = useAppContext();

    // Basic weather logic based on farm data
    const getWeatherIcon = () => {
        if (farmData?.weather?.rainfall > 100) return <CloudRain className="w-4 h-4" />;
        if (farmData?.weather?.humidity > 80) return <CloudFog className="w-4 h-4" />;
        return <CloudSun className="w-4 h-4 text-wheat" />;
    };

    return (
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 shrink-0 shadow-sm z-10 relative">
            <div className="flex items-center gap-4">
                {/* Breadcrumb / Title */}
                <div>
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Step 0{currentStep}
                    </h2>
                    <h1 className="text-lg font-serif font-bold text-soil">
                        {stepNames[currentStep]}
                    </h1>
                </div>
            </div>

        </header>
    );
}
