import React from 'react';
import { useAppContext } from './context/AppContext';
import Layout from './components/layout/Layout';

// Placeholder components for each step
import Step1_CollectData from './components/steps/Step1_CollectData';
import Step2_Predictions from './components/steps/Step2_Predictions';
import Step3_Explain from './components/steps/Step3_Explain';
import Step4_Simulate from './components/steps/Step4_Simulate';
import Step5_Advisory from './components/steps/Step5_Advisory';
import Step6_Offline from './components/steps/Step6_Offline';

export default function App() {
  const { currentStep } = useAppContext();

  return (
    <Layout>
      {currentStep === 1 && <Step1_CollectData />}
      {currentStep === 2 && <Step2_Predictions />}
      {currentStep === 3 && <Step3_Explain />}
      {currentStep === 4 && <Step4_Simulate />}
      {currentStep === 5 && <Step5_Advisory />}
      {currentStep === 6 && <Step6_Offline />}
    </Layout>
  );
}
