import Image from 'next/image';

import { Banner, LogoChamexRed, LogoFTD, LogoRedacao } from '@/assets';

export const HeroSection = () => {
	return (
		<section className="bg-white flex items-center justify-center w-full">
			<div className="backdrop-blur-sm flex justify-center gap-4 -mb-[35px] sm:-mb-[20px] lg:-mb-[55px] xl:-mb-[65px] px-4 py-4 w-full">
				<div className="flex flex-col md:max-w-[min(1395px,80vw)] relative w-full">
					<Image
						alt="Banner do concurso"
						className="w-full"
						priority
						src={Banner}
						width={1080}
					/>

					<div className="absolute flex-row flex-wrap gap-x-4 hidden items-center md:flex left-[59%] top-[72%] w-[50%]">
						<p className="font-bold pt-1 text-lg">
							Realização:
						</p>

						<Image alt="Logo Instituto Chamex" className="w-28" priority src={LogoChamexRed} width={112} />
						<Image alt="Logo Redação Online" className="w-28" priority src={LogoRedacao} width={112} />
						<Image alt="Logo FTD Educação" className="w-16" priority src={LogoFTD} width={64} />
					</div>
				</div>
			</div>
		</section>
	);
};
