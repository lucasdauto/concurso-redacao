'use client';

import React from 'react';

import { FormSectionContext } from '@/context/useFormSectionContext';

export const useFormSection = () => {
	const context = React.useContext(FormSectionContext);

	return context;
};
