'use client';

import clsx from 'clsx';
import React from 'react';

import { SearchableSelect } from '@/components/SearchableSelect';
import { useFormSection } from '@/hooks/useFormSection';
import { useSteps } from '@/hooks/useSteps';
import { maskCpf, maskDate } from '@/utils/mask';

import { Input } from '../../../../Input';
import {
	disabilityOptions,
	ethnicityOptions,
	genderOptions,
} from './studentOptionsUtils';

export const StepOne = () => {
	const [hasDisability, setHasDisability] = React.useState(false);

	const { setDisabilityArr, validateStudentEmail, formMethods } =
		useFormSection();

	const {
		formState: { errors },
		register,
		setValue,
	} = formMethods;

	const { activeStep } = useSteps();

	const containerClassName = clsx(
		'grid w-full gap-4 md:grid-cols-12',
		activeStep !== 0 &&
			'pointer-events-none absolute inset-0 opacity-0 transition-opacity'
	);

	return (
		<div className={containerClassName}>
			<h3 className="w-full text-xl font-bold md:col-span-12 ">
				Dados Cadastrais
			</h3>

			<Input
				id="student_name"
				placeholder="Digite o seu primeiro nome"
				autoComplete="name"
				labelMessage="Nome"
				containerClassName="md:col-span-4"
				isFullWidth
				errorMessage={errors?.firstName}
				{...register('firstName')}
			/>

			<Input
				id="student_last_name"
				placeholder="Digite o seu sobrenome"
				autoComplete="last-name"
				labelMessage="Sobrenome"
				containerClassName="md:col-span-4"
				isFullWidth
				errorMessage={errors?.lastName}
				{...register('lastName')}
			/>

			<Input
				id="cpf"
				placeholder="000.000.000-00"
				autoComplete="cpf"
				labelMessage="Digite o seu cpf"
				maxLength={14}
				inputMode="numeric"
				errorMessage={errors?.document}
				containerClassName="md:col-span-4"
				isFullWidth
				{...register('document', {
					onChange: (e) => {
						e.target.value = maskCpf(e);
					},
				})}
			/>

			<Input
				id="birthday"
				placeholder="00/00/0000"
				autoComplete="bday"
				labelMessage="Data de nascimento"
				inputMode="numeric"
				containerClassName="md:col-span-4"
				errorMessage={errors?.birthday}
				isFullWidth
				{...register('birthday', {
					onChange: (e) => {
						e.target.value = maskDate(e);
					},
				})}
			/>

			<Input
				id="ra"
				placeholder="Digite o seu RA"
				autoComplete="matricula"
				containerClassName="md:col-span-4"
				labelMessage="RA ou Matrícula do Estudante"
				errorMessage={errors?.ra}
				isFullWidth
				{...register('ra')}
			/>

			<Input
				id="email"
				type="email"
				inputMode="email"
				placeholder="Digite o seu melhor email"
				containerClassName="md:col-span-4"
				autoComplete="email"
				labelMessage="E-mail"
				isFullWidth
				errorMessage={errors?.email}
				{...register('email')}
				onBlur={(e) => {
					validateStudentEmail(e.target.value);
				}}
			/>

			<SearchableSelect
				labelMessage="Seu gênero"
				errorMessage={errors?.gender}
				id="gender"
				isFullWidth
				getCurrentValue={(o: any) => {
					setValue('gender', Number(o.value));

					return o;
				}}
				containerClassName="md:col-span-6"
				options={genderOptions}
			/>

			<SearchableSelect
				labelMessage="Sua etnia"
				errorMessage={errors?.ethnicity}
				id="ethnicity"
				containerClassName="md:col-span-6"
				isFullWidth
				getCurrentValue={(option: any) => {
					setValue('ethnicity', option.value);

					return option;
				}}
				options={ethnicityOptions}
			/>

			<div className="form-control md:col-span-12">
				<label
					htmlFor="hasDisability"
					className="flex place-items-center gap-4"
				>
					<span className="label-text text-lg font-bold">
						PCD(Pessoa com Deficiência)?
					</span>
					<input
						type="checkbox"
						id="hasDisability"
						className="checkbox-success checkbox rounded-full"
						onChange={(e) => {
							setHasDisability(e.target.checked);
							return e;
						}}
					/>
				</label>
			</div>

			<div
				className={clsx(
					'gap-4 md:col-span-12',
					hasDisability ? 'form-control' : 'hidden'
				)}
			>
				<span className="text-lg font-bold">Selecione suas deficiências:</span>

				<div className="grid  gap-2 md:grid-cols-2 md:col-span-6 lg:grid-cols-4">
					{disabilityOptions.map((disability, idx) => (
						<div
							key={disability}
							className="flex w-full flex-row-reverse items-center justify-end gap-2"
						>
							<label htmlFor={`disability-${idx + 1}`} className="font-bold">
								{disability}
							</label>
							<input
								type="checkbox"
								value={idx + 1}
								id={`disability-${idx + 1}`}
								className="checkbox rounded-full"
								onChange={(e) => {
									setDisabilityArr(e.target.value);
									return e;
								}}
							/>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};
