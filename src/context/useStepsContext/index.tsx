/* eslint-disable react-hooks/exhaustive-deps */

'use client';

import React from 'react';

import { StepsProviderProps, UseStepsContextProps } from './types';

export const StepsContext = React.createContext({} as UseStepsContextProps);

export const StepsContextProvider = ({ children }: StepsProviderProps) => {
	const [activeStep, setActiveStep] = React.useState(0);

	const handleBack = React.useCallback(() => {
		setActiveStep((prevActiveStep) => prevActiveStep - 1);
	}, []);

	const handleNext = React.useCallback(async () => {
		setActiveStep((prevActiveStep) => prevActiveStep + 1);
	}, []);

	const contextValue = React.useMemo(
		() => ({ handleBack, handleNext, activeStep, setActiveStep }),
		[handleBack, handleNext, activeStep, setActiveStep]
	);

	return (
		<StepsContext.Provider value={contextValue}>
			{children}
		</StepsContext.Provider>
	);
};
