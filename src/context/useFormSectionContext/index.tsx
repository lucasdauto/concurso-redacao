/* eslint-disable react-hooks/exhaustive-deps */

'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { StatesDTO } from '@/DTOs/StatesDTO';
import { ViaCEPProps } from '@/DTOs/viaCEP';
import { useSteps } from '@/hooks/useSteps';
import { redacaoApi } from '@/services/redacaoApi';
import { unMask } from '@/utils/mask';

import { schema } from './schema';
import { FormData, UseFormSectionProps } from './types';

export const FormSectionContext = React.createContext(
	{} as UseFormSectionProps
);

export const UseFormSectionContext = ({
	children,
}: React.PropsWithChildren) => {
	const [unitValue, setUnitValue] = React.useState('');
	const { handleNext, activeStep, handleBack } = useSteps();

	const router = useRouter();

	const formMethods = useForm<FormData>({
		resolver: yupResolver(schema),
	});

	const { watch, setValue, setError, clearErrors, trigger } = formMethods;

	const emailValidationMutation = useMutation({
		mutationFn: (email: string) =>
			redacaoApi.post('/integrations/aipi/email', { email }),
		onError: () => {
			setError('email', { message: 'Email já cadastrado' });
		},
		onSuccess: () => {
			clearErrors(['email']);
		},
	});

	const brazilStatesQuery = useQuery({
		queryKey: ['brazilStates'],
		queryFn: async () => {
			const data = await axios.get<StatesDTO>(
				'https://servicodados.ibge.gov.br/api/v1/localidades/estados'
			);

			const formattedData = data.data.map((state) => {
				return {
					label: state.nome,
					value: state.sigla,
				};
			});

			return formattedData;
		},
	});

	const zipCodeMutation = useMutation({
		mutationFn: (zipCode: string) => {
			return axios.get<ViaCEPProps>(`https://viacep.com.br/ws/${zipCode}/json`);
		},
		onError: () => {
			setError('zipCode', { message: 'CEP não encontrado' });
		},
		onSuccess: ({ data }) => {
			toast.success('CEP encontrado com sucesso');

			setValue('city', data.localidade);
			setValue('state', data.uf);
			setValue('neighborhood', data.bairro);
			setValue('address', data.logradouro);
			setValue('complement', data.complemento);
			setValue('number', data.ddd);
		},
	});

	const subscribeMutation = useMutation({
		mutationFn: ({
			document,
			whatsapp,
			phone,
			firstName,
			lastName,
			zipCode,
			unit,
			classes,
			...rest
		}: FormData) => {
			const formattedData = {
				name: `${firstName} ${lastName}`,
				phone: phone ? unMask(phone) : undefined,
				whatsapp: unMask(whatsapp),
				zipCode: unMask(zipCode),
				document: unMask(document),
				class: classes,
				unit: unitValue,
				...rest,
			};
			return redacaoApi.post('/integrations/aipi/subscription', formattedData);
		},
		onSuccess: (data) => {
			toast.success('Inscrição realizada com sucesso');

			router.push(
				`https://app.redacaonline.com.br/chamex/session/redirect/${data?.data.id}`
			);
		},
	});

	const validateStudentEmail = (email: string) => {
		emailValidationMutation.mutate(email);

		return emailValidationMutation.isSuccess;
	};

	const handleSubmitForm = (data: FormData) => {
		subscribeMutation.mutate(data);
	};

	const fillUpStudentAddress = (address: string) => {
		if (address.length < 8) return;

		zipCodeMutation.mutate(address);
	};

	const setDisabilityArr = (value: string) => {
		const disabilityOptions = watch('disability');

		if (disabilityOptions?.includes(value)) {
			setValue(
				'disability',
				disabilityOptions?.filter((d) => d !== value)
			);

			return;
		}

		if (typeof disabilityOptions === 'undefined') {
			setValue('disability', [value]);

			return;
		}

		setValue('disability', [...(disabilityOptions as any), value]);
	};

	const validateStepOne = async () => {
		const isValid = await trigger([
			'firstName',
			'lastName',
			'document',
			'birthday',
			'gender',
			'email',
			'ethnicity',
		]);

		if (!isValid) return;

		handleNext();
	};

	const validateStepTwo = async () => {
		const isValid = await trigger([
			'zipCode',
			'state',
			'city',
			'address',
			'neighborhood',
			'number',
		]);

		if (!isValid) return;

		handleNext();
	};

	const validateStepThree = async () => {
		const isValid = await trigger(['whatsapp', 'phone']);

		if (!isValid) return;

		handleNext();
	};

const validateStepFour = async () => {
	const isValid = await trigger(['unit', 'classes', 'acceptTerms']);
	if (!isValid) return;
	handleNext();
};

const validateNextStep = async () => {
	if (activeStep === 0) {
		await validateStepOne();
		return;
	}

	if (activeStep === 1) {
		await validateStepTwo();
		return;
	}

	if (activeStep === 2) {
		await validateStepThree();
		return;
	}

	if (activeStep === 3) {
		await validateStepFour();
		return;
	}
};

	const contextValue = React.useMemo(
		() => ({
			unitValue,
			setUnitValue,
			setDisabilityArr,
			fillUpStudentAddress,
			validateStudentEmail,
			validateNextStep,
			handleSubmitForm,
			brazilianStates: brazilStatesQuery.data || [],
			formMethods,
			handleBack,
		}),
		[
			unitValue,
			setUnitValue,
			setDisabilityArr,
			fillUpStudentAddress,
			validateStudentEmail,
			validateNextStep,
			handleSubmitForm,
			handleBack,
		]
	);

	return (
		<FormSectionContext.Provider value={contextValue}>
			{children}
		</FormSectionContext.Provider>
	);
};
