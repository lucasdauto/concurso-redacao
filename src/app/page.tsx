import dynamic from 'next/dynamic';

import {
	AboutSection,
	HeroSection,
	PrizesSection,
} from '@/components/mainSections';

const DynamicForm = dynamic(
	() => import('@/components/mainSections/FormSection'),
	{
		loading: () => <p>Carregando...</p>,
	}
);

export default function Home() {
	return (
		<main className="flex min-h-screen w-full flex-col overflow-x-hidden">
			<HeroSection />
			<a id="sobre"></a>
			<AboutSection />
			<PrizesSection />

			<DynamicForm />
			<a id="contato"></a>
		</main>
	);
}
