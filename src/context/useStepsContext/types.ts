import React from 'react';

export interface SelectProps {
	value: string;
	label: string;
}

export type FormData = {
	firstName: string;
	lastName: string;
	document: string;
	birthday: string;
	gender: number;
	ethnicity: number;
	disability?: Array<string | undefined>;
	ra?: string;
	email: string;
	zipCode: string;
	state: string;
	city: string;
	neighborhood: string;
	number: string;
	address: string;
	complement?: string;
	whatsapp: string;
	phone?: string;
	unit?: string;
	classes: SelectProps;
	acceptTerms: boolean;
};

export interface StepsProviderProps extends React.PropsWithChildren {}

export interface UseStepsContextProps {
	handleBack: () => void;
	handleNext: () => Promise<void>;
	activeStep: number;
	setActiveStep: React.Dispatch<React.SetStateAction<number>>;
}
