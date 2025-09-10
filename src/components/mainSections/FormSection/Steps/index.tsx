'use client';

import clsx from 'clsx';

import { useSteps } from '@/hooks/useSteps';

export const Steps = () => {
	const { activeStep, setActiveStep } = useSteps();

	const setCurrentStep = (step: number) => {
		if (step === activeStep) return;

		if (step < activeStep) {
			setActiveStep(step);
		}
	};

	return (
		<ul className="steps">
			<li className="step step-primary">
				<button
					type="button"
					className="btn-sm md:btn-lg btn-ghost"
					onClick={() => setCurrentStep(0)}
				>
					Dados Cadastrais
				</button>
			</li>
			<li className={clsx('step', activeStep > 0 && 'step-primary')}>
				<button
					type="button"
					className="btn-sm md:btn-lg btn-ghost"
					onClick={() => setCurrentStep(1)}
				>
					Dados endereço
				</button>
			</li>
			<li className={clsx('step', activeStep > 1 && 'step-primary')}>
				<button
					type="button"
					className="btn-sm md:btn-lg btn-ghost"
					onClick={() => setCurrentStep(2)}
				>
					Telefone
				</button>
			</li>
			<li className={clsx('step', activeStep > 2 && 'step-primary')}>
				<button
					type="button"
					className="btn-sm md:btn-lg btn-ghost"
					onClick={() => setCurrentStep(3)}
				>
					Instituição
				</button>
			</li>
			<li className={clsx('step', activeStep > 3 && 'step-primary')}>
				<button
					type="button"
					className="btn-sm md:btn-lg btn-ghost"
					onClick={() => setCurrentStep(4)}
				>
					Conclusão
				</button>
			</li>
		</ul>
	);

};
