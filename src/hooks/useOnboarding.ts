import { useState, useEffect } from 'react';

const ONBOARDING_KEY = 'elbecerro-onboarding-completed';

export function useOnboarding() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const completed = localStorage.getItem(ONBOARDING_KEY);
    if (!completed) {
      // Esperar un poco antes de mostrar el onboarding
      setTimeout(() => {
        setShowOnboarding(true);
      }, 1000);
    }
  }, []);

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const skipOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem(ONBOARDING_KEY, 'true');
    setCurrentStep(0);
  };

  const completeOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem(ONBOARDING_KEY, 'true');
    setCurrentStep(0);
  };

  const resetOnboarding = () => {
    localStorage.removeItem(ONBOARDING_KEY);
    setShowOnboarding(true);
    setCurrentStep(0);
  };

  return {
    showOnboarding,
    currentStep,
    nextStep,
    skipOnboarding,
    completeOnboarding,
    resetOnboarding
  };
}
