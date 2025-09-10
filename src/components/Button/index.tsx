/* eslint-disable react/button-has-type */
import clsx from 'clsx';
import React from 'react';

import { ButtonProps } from './types';

export const ButtonBase: React.ForwardRefRenderFunction<
	HTMLButtonElement,
	ButtonProps
> = (
	{ isLoading, disabled, className, children, type = 'button', ...rest },
	ref
) => {
	const classNameSchema = clsx('btn', className, disabled && 'btn-disabled');

	return (
		<button
			className={classNameSchema}
			disabled={isLoading || disabled}
			type={type}
			ref={ref}
			{...rest}
		>
			{isLoading && <span className="loading loading-spinner" />}

			{children}
		</button>
	);
};

export const Button = React.forwardRef(ButtonBase);
