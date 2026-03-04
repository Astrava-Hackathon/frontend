import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    // Step 1: Collect Farm Data
    const [farmData, setFarmData] = useState({
        weather: { temperature: 26, rainfall: 120, humidity: 60 },
        soil: { nitrogen: 45, phosphorus: 20, potassium: 30, ph: 6.5 },
        cropStage: { cropType: 'Maize', stage: 'Vegetative', area: 5, season: 'Kharif' }
    });

    // Step 2: Generate Predictions
    const [predictions, setPredictions] = useState(null);

    // Step 3: Explain Predictions
    const [explanations, setExplanations] = useState(null);

    // Step 4: Simulate Decisions
    const [scenarios, setScenarios] = useState([]);

    // Step 5: Advisory
    const [advisories, setAdvisories] = useState([]);

    // Step 6: Connectivity
    const [connectivity, setConnectivity] = useState({
        isOnline: navigator.onLine,
        lastSynced: new Date().toISOString(),
        cachedData: false
    });

    // Current Step in Navigation (1-6)
    const [currentStep, setCurrentStep] = useState(1);
    const [unlockedSteps, setUnlockedSteps] = useState([1]); // Steps unlocked so far

    // Set up online/offline listeners
    useEffect(() => {
        const handleOnline = () => setConnectivity(prev => ({ ...prev, isOnline: true }));
        const handleOffline = () => setConnectivity(prev => ({ ...prev, isOnline: false }));

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const value = {
        farmData, setFarmData,
        predictions, setPredictions,
        explanations, setExplanations,
        scenarios, setScenarios,
        advisories, setAdvisories,
        connectivity, setConnectivity,
        currentStep, setCurrentStep,
        unlockedSteps, setUnlockedSteps
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
