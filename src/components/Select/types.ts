import React from 'react';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

export interface SelectInputProps
	extends React.SelectHTMLAttributes<HTMLSelectElement> {
	errorMessage?:
		| FieldError
		| Partial<{
				type: string | number;
				message: string;
		  }>
		| Merge<FieldError, FieldErrorsImpl<any>>;
	labelMessage?: string;
	hideLabel?: boolean;
	isFullWidth?: boolean;
	containerClassName?: string;
	options: Array<{ value: string; label: string }>;
	selectDefaultValue?: string;
}
