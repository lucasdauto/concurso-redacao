'use client';

import clsx from 'clsx';
import React, { ForwardRefRenderFunction } from 'react';

import { SelectInputProps } from './types';

export const SelectBase: ForwardRefRenderFunction<
	HTMLSelectElement,
	SelectInputProps
> = (
	{
		id,
		errorMessage,
		labelMessage,
		className,
		isFullWidth,
		hideLabel = false,
		containerClassName,
		options,
		selectDefaultValue,
		...rest
	},
	ref
) => {
	const classNameSchema = clsx(
		'flex px-4 py-2 rounded-xl select select-bordered',
		className,
		errorMessage && 'select-error',
		isFullWidth && 'w-full'
	);

	const tempContainerClassName = clsx(
		'relative flex flex-col items-start gap-2',
		isFullWidth && 'w-full',
		containerClassName
	);

	return (
		<div className={tempContainerClassName}>
			{labelMessage ? (
				<label
					className={clsx('text-lg', hideLabel ? 'sr-only' : 'w-full')}
					htmlFor={id}
				>
					{labelMessage}
				</label>
			) : null}

			<div
				className={clsx(
					'flex items-center justify-center',
					isFullWidth && 'w-full'
				)}
			>
				<select id={id} ref={ref} className={`${classNameSchema}`} {...rest}>
					{selectDefaultValue ? (
						<option disabled selected>
							{selectDefaultValue}
						</option>
					) : null}
					{options.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
			</div>

			{errorMessage ? (
				<span className=" font-light text-error">
					{String(errorMessage?.message)}
				</span>
			) : null}
		</div>
	);
};

export const Select = React.forwardRef(SelectBase);
