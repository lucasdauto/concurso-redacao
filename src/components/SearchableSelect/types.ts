import React from 'react';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';
import { GetOptionValue } from 'react-select';

export interface OptionProps {
	value: string;
	label: string;
	__isNew__?: boolean;
}

export interface SearchableSelectProps {
	getCurrentValue?: GetOptionValue<OptionProps>;
	id?: string;
	disabled?: boolean;
	options: OptionProps[];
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
