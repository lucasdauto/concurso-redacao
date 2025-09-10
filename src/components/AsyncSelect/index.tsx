/* eslint-disable no-nested-ternary */
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */

'use client';

import { useQuery } from '@tanstack/react-query';
import { useClickAway } from '@uidotdev/usehooks';
import clsx from 'clsx';
import React from 'react';
import { FiArrowDown } from 'react-icons/fi';

import { UnitsDTO } from '@/DTOs/UnitsDTO';
import { redacaoApi } from '@/services/redacaoApi';

import { AsyncSelectProps } from './types';

const fetchUnits = async (name?: string) => {
	const formattedName = name?.trim().toLowerCase();

	const { data } = await redacaoApi.get<UnitsDTO>('/units', {
		params: { name: formattedName, limit: 100 },
	});

	const formattedData = data.map((unit) => {
		return {
			value: unit.id,
			label: `${unit.name} - ${unit.city} - ${unit.state} - ${unit.external_id}`,
			id: unit.id,
		};
	});

	return formattedData;
};

export const AsyncSearchableSelect = ({
	updateUnitValue,
	id,
	errorMessage,
	labelMessage,
	isFullWidth,
	hideLabel,
	containerClassName,
}: AsyncSelectProps) => {
	const [unitValue, setUnitValue] = React.useState<string>('');
	const [isMenuOpen, setIsMenuOpen] = React.useState<boolean>(false);

	const unitsQuery = useQuery({
		queryKey: ['units', unitValue || ''],
		queryFn: () => fetchUnits(unitValue),
		staleTime: Infinity,
	});

	const tempContainerClassName = clsx(
		'relative flex flex-col items-start gap-2',
		isFullWidth && 'w-full',
		containerClassName
	);

	const classNameSchema = clsx(
		'input input-bordered w-full pr-10',
		errorMessage && 'input-error',
		isFullWidth && 'w-full'
	);

	const ref = useClickAway(() => {
		setIsMenuOpen(false);
	});

	const updateValue = (unit: { value: string; label: string; id: string }) => {
		setUnitValue(unit.label);
		setIsMenuOpen(false);

		// Agora passa tanto o ID quanto as informações completas da unidade
		updateUnitValue(unit.value, unit);
	};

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

			<div className="relative h-full w-full">
				<input
					type="text"
					id={id}
					className={classNameSchema}
					placeholder="Selecione..."
					value={unitValue}
					onFocus={() => setIsMenuOpen(true)}
					onChange={(e) => setUnitValue(e.target.value)}
				/>

				<div className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center justify-center gap-2">
					<FiArrowDown />
				</div>

				<ul
					className={clsx(
						'absolute z-50 max-h-40 w-full overflow-y-auto rounded-xl border bg-gray-50 p-2',
						isMenuOpen ? 'block' : 'hidden'
					)}
					// @ts-ignore
					ref={ref}
				>
					{unitsQuery?.data?.length === 0 ? (
						<li className="p-2 text-sm">
							{unitValue.length === 0
								? 'Busque pelo nome da unidade'
								: 'Nenhum resultado encontrado'}
						</li>
					) : unitsQuery.isLoading ? (
						<li className="p-2 text-sm">Carregando...</li>
					) : (
						unitsQuery?.data?.map((unit) => (
							<li key={unit.id} className="text-sm hover:bg-gray-100">
								<button
									type="button"
									className="h-full w-full p-2 text-left"
									onClick={() => updateValue(unit)}
								>
									{unit.label}
								</button>
							</li>
						))
					)}
				</ul>
			</div>

			{errorMessage && (
				<p className="text-error">{errorMessage.message as string}</p>
			)}
		</div>
	);
};