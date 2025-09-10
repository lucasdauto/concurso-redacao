'use client';

import clsx from 'clsx';
import { useFormContext } from 'react-hook-form';

import { useSteps } from '@/hooks/useSteps';
import { maskPhone } from '@/utils/mask';

import { Input } from '../../../../Input';

export const StepThree = () => {
	const {
		formState: { errors },
		register,
	} = useFormContext();

	const { activeStep } = useSteps();

	const containerClassName = clsx(
		'grid w-full gap-4 md:grid-cols-2',
		activeStep !== 2 &&
			'pointer-events-none absolute inset-0 opacity-0 transition-opacity'
	);

	return (
		<div className={containerClassName}>
			<h3 className="col-span-2 w-full text-xl font-bold ">Telefone</h3>

			<Input
				id="whatsapp"
				type="tel"
				placeholder="(00) 00000-0000"
				inputMode="tel"
				maxLength={15}
				labelMessage="Celular / Whatsapp"
				autoComplete="tel"
				containerClassName="col-span-2 md:col-span-1"
				errorMessage={errors?.whatsapp}
				isFullWidth
				{...register('whatsapp', {
					onChange: (e) => {
						e.target.value = maskPhone(e);
					},
				})}
			/>

			<Input
				id="phone"
				type="tel"
				maxLength={15}
				placeholder="(00) 00000-0000"
				labelMessage="Telefone Fixo (Opcional)"
				inputMode="numeric"
				autoComplete="tel"
				containerClassName="col-span-2 md:col-span-1"
				errorMessage={errors?.phone}
				isFullWidth
				{...(register('phone'),
				{
					onChange: (e) => {
						e.target.value = maskPhone(e);
					},
				})}
			/>
		</div>
	);
};
