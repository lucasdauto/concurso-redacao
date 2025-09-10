'use client';

import clsx from 'clsx';

import { Select } from '@/components/Select';
import { useFormSection } from '@/hooks/useFormSection';
import { useSteps } from '@/hooks/useSteps';
import { maskCep } from '@/utils/mask';

import { Input } from '../../../../Input';

export const StepTwo = () => {
	const { fillUpStudentAddress, brazilianStates, formMethods } =
		useFormSection();

	const {
		formState: { errors },
		register,
	} = formMethods;

	const { activeStep } = useSteps();

	const containerClassName = clsx(
		'grid w-full gap-4 md:grid-cols-4',
		activeStep !== 1 &&
			'pointer-events-none absolute inset-0 opacity-0 transition-opacity'
	);

	return (
		<div className={containerClassName}>
			<h3 className="col-span-4 w-full text-xl font-bold ">Dados Endereço</h3>

			<Input
				id="zip-code"
				placeholder="00000-000"
				labelMessage="CEP"
				autoComplete="shipping postal-code"
				inputMode="numeric"
				containerClassName="col-span-2 md:col-span-1"
				isFullWidth
				errorMessage={errors?.zipCode}
				{...register('zipCode', {
					onBlur: (e) => {
						fillUpStudentAddress(e.target.value);
					},
					onChange: (e) => {
						e.target.value = maskCep(e);
					},
				})}
			/>

			<Select
				id="state"
				labelMessage="Estado"
				autoComplete="shipping address-level1 region"
				errorMessage={errors?.state}
				containerClassName="col-span-2 md:col-span-1"
				options={brazilianStates}
				isFullWidth
				{...register('state')}
			/>

			<Input
				id="city"
				labelMessage="Cidade"
				placeholder="Recife"
				autoComplete="shipping address-level2 locality"
				containerClassName="col-span-4 md:col-span-2"
				isFullWidth
				errorMessage={errors?.city}
				{...register('city')}
			/>

			<Input
				id="neighborhood"
				labelMessage="Bairro"
				placeholder="Cidade Nova"
				size={40}
				errorMessage={errors?.neighborhood}
				containerClassName="col-span-4 md:col-span-1"
				isFullWidth
				{...register('neighborhood')}
			/>

			<Input
				id="address"
				labelMessage="Endereço"
				placeholder="Av. Paulista"
				autoComplete="street-address address-level3"
				containerClassName="col-span-4 md:col-span-2"
				size={60}
				isFullWidth
				errorMessage={errors?.address}
				{...register('address')}
			/>

			<Input
				id="number"
				type="number"
				labelMessage="Número"
				inputMode="numeric"
				placeholder="00°"
				autoComplete="address-line2"
				containerClassName="col-span-4 md:col-span-1"
				isFullWidth
				errorMessage={errors?.number}
				{...register('number')}
			/>

			<Input
				id="complement"
				placeholder="Apartamento, bloco, etc. (opcional)"
				labelMessage="Complemento"
				autoComplete="address-line3"
				containerClassName="col-span-4"
				isFullWidth
				{...register('complement')}
			/>
		</div>
	);
};
