/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */

'use client';

import clsx from 'clsx';
import React from 'react';
import Select from 'react-select';

import { SearchableSelectProps } from './types';

export const SearchableSelect = ({
	getCurrentValue,
	id,
	errorMessage,
	labelMessage,
	isFullWidth,
	hideLabel = false,
	containerClassName,
	icon,
	disabled,
	options,
	...rest
}: SearchableSelectProps) => {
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

			<Select
				getOptionValue={getCurrentValue}
				options={options}
				isDisabled={disabled}
				instanceId={id}
				className={classNameSchema}
				noOptionsMessage={() => 'Nenhuma opção encontrada'}
				placeholder="Selecione..."
				aria-label="Selecione..."
				loadingMessage={() => 'Carregando...'}
				styles={{
					control: (base) => ({
						...base,
						borderRadius: '0.75rem',
					}),
					menu: (base) => ({
						...base,
						maxHeight: '150px',
					}),
					menuList: (base) => ({
						...base,
						maxHeight: '150px',
					}),
				}}
				{...rest}
			/>

			{errorMessage && (
				<p className="text-red-500">{errorMessage.message as string}</p>
			)}
		</div>
	);
};
