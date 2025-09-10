import React from 'react';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

export interface OptionProps {
	value: string;
	label: string;
	id: number;
}

export interface AsyncSelectProps {
	id?: string;
	updateUnitValue: (unitId: string, unitInfo: { value: string; label: string; id: string }) => void;
	disabled?: boolean;
	containerClassName?: string;
	hideLabel?: boolean;
	isFullWidth?: boolean;
	icon?: React.ReactNode;
	labelMessage?: string;
	errorMessage?:
		| FieldError
		| Partial<{
				type: string | number;
				message: string;
		  }>
		| Merge<FieldError, FieldErrorsImpl<any>>;
}