import { UseFormReturn } from 'react-hook-form';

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
	unitInfo?: {
    label: string;
    value?: string;
  };
	classes: SelectProps;
	acceptTerms: boolean;
};

export type FormMethodsProps = UseFormReturn<FormData, any, FormData>;

export interface UseFormSectionProps {
	unitValue: string;
	setUnitValue: (value: string) => void;
	setDisabilityArr: (value: string) => void;
	fillUpStudentAddress: (address: string) => void;
	validateStudentEmail: (email: string) => boolean;
	validateNextStep: () => Promise<void>;
	handleSubmitForm: (data: FormData) => void;
	brazilianStates: SelectProps[];
	formMethods: FormMethodsProps;
	handleBack: () => void;
}
