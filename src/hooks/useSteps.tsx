'use client';

import React from 'react';

import { StepsContext } from '@/context/useStepsContext';

export const useSteps = () => {
	const context = React.useContext(StepsContext);

	return context;
};
