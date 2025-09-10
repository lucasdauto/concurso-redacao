'use client';

import clsx from 'clsx';

import { Button } from '@/components/Button';
import { useFormSection } from '@/hooks/useFormSection';
import { useSteps } from '@/hooks/useSteps';

export const NavButtons = () => {
	const { activeStep } = useSteps();

	const { validateNextStep, formMethods, handleBack } = useFormSection();
	const {
		formState: { isSubmitting },
	} = formMethods;

	return (
		<div className="flex w-full flex-col items-center justify-center gap-4 md:flex-row">
			<Button type="button" onClick={handleBack} disabled={activeStep === 0}>
				Voltar
			</Button>

			<Button
				type="button"
				onClick={validateNextStep}
				className={clsx('btn-primary', activeStep === 4 && 'hidden')}
			>
				Avançar
			</Button>

			<Button
				type="submit"
				className={clsx('btn-primary', activeStep !== 4 && 'hidden')}
				disabled={isSubmitting}
			>
				Enviar
			</Button>
		</div>
	);
}
