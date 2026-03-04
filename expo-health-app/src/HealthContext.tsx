import React, { createContext, useState, useContext } from 'react';

type HealthContextType = {
    waterLevel: number;
    setWaterLevel: (val: number) => void;
    walkingMins: number;
    setWalkingMins: (val: number) => void;
    weightsMins: number;
    setWeightsMins: (val: number) => void;
    calories: number;
    setCalories: (val: number) => void;
    sleepHours: number;
    setSleepHours: (val: number) => void;
};

const HealthContext = createContext<HealthContextType | undefined>(undefined);

export const HealthProvider = ({ children }: { children: React.ReactNode }) => {
    const [waterLevel, setWaterLevel] = useState(2); // Initial literal glasses
    const [walkingMins, setWalkingMins] = useState(30);
    const [weightsMins, setWeightsMins] = useState(45);
    const [calories, setCalories] = useState(1200);
    const [sleepHours, setSleepHours] = useState(7);

    return (
        <HealthContext.Provider value={{
            waterLevel, setWaterLevel,
            walkingMins, setWalkingMins,
            weightsMins, setWeightsMins,
            calories, setCalories,
            sleepHours, setSleepHours
        }}>
            {children}
        </HealthContext.Provider>
    );
};

export const useHealth = () => {
    const context = useContext(HealthContext);
    if (!context) throw new Error('useHealth must be used within HealthProvider');
    return context;
};
