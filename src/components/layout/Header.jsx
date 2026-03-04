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

    return 
}
