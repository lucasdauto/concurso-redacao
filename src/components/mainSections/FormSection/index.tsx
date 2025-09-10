'use client';

/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/label-has-associated-control */

import React from 'react';
import { FormProvider } from 'react-hook-form';

import { useFormSection } from '@/hooks/useFormSection';

import { NavButtons } from './NavButtons';
import { Steps } from './Steps';
import { StepFour } from './Steps/StepFour';
import { StepFive } from './Steps/StepFive';
import { StepOne } from './Steps/StepOne/index';
import { StepThree } from './Steps/StepThree';
import { StepTwo } from './Steps/StepTwo';

export const FormSection = () => {
	const { formMethods, handleSubmitForm } = useFormSection();

	const { handleSubmit } = formMethods as any;

	return (
		<section className="mb-12 flex w-full flex-col items-center justify-center">
			<FormProvider {...formMethods}>
				<form
					onSubmit={handleSubmit(handleSubmitForm)}
					className="grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-8 text-lg font-bold"
					id="subscription-form"
				>
					<h2 className="flex-col text-4xl font-bold">Inscreva-se</h2>

					<Steps />

					<StepOne />

					<StepTwo />

					<StepThree />

				<StepFour />
				<StepFive />

					<NavButtons />
				</form>
			</FormProvider>
		</section>
	);
};

// export default for dynamic import
export default FormSection;
