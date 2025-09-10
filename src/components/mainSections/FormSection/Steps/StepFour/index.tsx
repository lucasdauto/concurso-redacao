'use client';

import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { useFormContext } from 'react-hook-form';

import { AsyncSearchableSelect } from '@/components/AsyncSelect';
import { CreatableSelect } from '@/components/CreatableSelect';
import { ClassesDTO } from '@/DTOs/ClassesDTO';
import { useFormSection } from '@/hooks/useFormSection';
import { useSteps } from '@/hooks/useSteps';
import { redacaoApi } from '@/services/redacaoApi';

import { Input } from '../../../../Input';

const fetchClasses = async (unitId: string) => {
	const { data } = await redacaoApi.get<ClassesDTO>('/classes/', {
		params: { unit_id: unitId },
	});

	const formattedData = data.map((unit) => {
		return {
			label: unit.name,
			value: unit.id,
		};
	});

	return formattedData;
};

export const StepFour = () => {
	const { unitValue, setUnitValue } = useFormSection();

	const {
		formState: { errors },
		register,
		setValue,
	} = useFormContext();

	const classesQuery = useQuery({
		queryKey: ['classes', unitValue || ''],
		queryFn: () => fetchClasses(unitValue),
		staleTime: Infinity,
	});

	const { activeStep } = useSteps();

	const containerClassName = clsx(
		'grid w-full gap-4 grid-cols-2',
		activeStep !== 3 &&
			'pointer-events-none absolute inset-0 opacity-0 transition-opacity'
	);

	// Função para atualizar tanto o unitValue quanto as informações completas da unidade
	const handleUnitChange = (unitId: string, unitInfo: { value: string; label: string; id: string }) => {
		setUnitValue(unitId);
		// Armazena as informações completas da unidade no formulário
		setValue('unitInfo', unitInfo);
	};

	return (
		<div className={containerClassName}>
			<h3 className="col-span-2 w-full text-xl font-bold">Conclusão</h3>

			<AsyncSearchableSelect
				labelMessage="Selecione sua escola"
				errorMessage={errors?.unit}
				containerClassName="col-span-2 md:col-span-1"
				id="unit"
				isFullWidth
				updateUnitValue={handleUnitChange}
			/>

			<CreatableSelect
				getCurrentValue={(e: any) => {
					setValue('classes', e);

					return e;
				}}
				disabled={unitValue.length <= 3}
				errorMessage={errors?.classes}
				containerClassName="col-span-2 md:col-span-1"
				id="classes"
				isFullWidth
				labelMessage="Selecione sua turma"
				options={classesQuery.data || ([] as any)}
			/>

			<Input
				id="accept-terms"
				type="checkbox"
				labelMessage="Aceitar os termos do edital"
				containerClassName="col-span-2 md:justify-self-end "
				errorMessage={errors?.acceptTerms}
				{...register('acceptTerms')}
			/>
		</div>
	);
};