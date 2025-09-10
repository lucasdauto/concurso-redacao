import React from 'react';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';
import { GetOptionValue } from 'react-select';

export interface OptionProps {
	value: string;
	label: string;
	__isNew__?: boolean;
}

export interface CreatableSelectProps {
	getCurrentValue?: GetOptionValue<OptionProps>;
	id?: string;
	disabled?: boolean;
	icon?: React.ReactNode;
	isFullWidth?: boolean;
	containerClassName?: string;
	options: OptionProps[];
	labelMessage?: string;
	hideLabel?: boolean;
	errorMessage?:
		| FieldError
		| Partial<{
				type: string | number;
				message: string;
		  }>
		| Merge<FieldError, FieldErrorsImpl<any>>;
}
