/* eslint-disable no-param-reassign */
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */

'use client';

import clsx from 'clsx';
import React from 'react';
import ReactCreatableSelect from 'react-select/creatable';

import { CreatableSelectProps } from './types';

export const CreatableSelect = ({
	id,
	errorMessage,
	labelMessage,
	isFullWidth,
	hideLabel = false,
	containerClassName,
	icon,
	disabled,
	getCurrentValue,
	options,
	...rest
}: CreatableSelectProps) => {
	const tempContainerClassName = clsx(
		'relative flex flex-col items-start gap-2',
		isFullWidth && 'w-full',
		containerClassName
	);

	const classNameSchema = clsx(
		icon ? 'rounded-r-xl' : 'rounded-xl',
		errorMessage && 'input-error',
		isFullWidth && 'w-full'
	);

	return (
		<div className={tempContainerClassName}>
			{labelMessage && (
				<label
					className={clsx(
						'rounded-xl text-lg',
						hideLabel ? 'sr-only' : 'w-full'
					)}
					htmlFor={id}
				>
					{labelMessage}
				</label>
			)}

			<ReactCreatableSelect
				onInputChange={(e) => {
					return e;
				}}
				getOptionValue={getCurrentValue}
				options={options}
				isClearable
				styles={{
					control: (base) => ({
						...base,
						borderRadius: '0.75rem',
					}),
				}}
				instanceId={id}
				hideSelectedOptions
				isDisabled={disabled}
				className={classNameSchema}
				noOptionsMessage={() => 'Nenhuma opção encontrada'}
				formatCreateLabel={(inputValue) => `Criar "${inputValue}"`}
				placeholder="Selecione..."
				aria-label="Selecione..."
				loadingMessage={() => 'Carregando...'}
				{...rest}
			/>

			{errorMessage && (
				<p className="text-red-500">{errorMessage.message as string}</p>
			)}
		</div>
	);
};
