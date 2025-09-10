import Image from 'next/image';

import { LogoChamexWhite } from '@/assets';

export const Footer = () => {
	return (
		<footer className="bg-[#4ABE9F] flex justify-center px-4 py-8 w-full">
			<div className="flex flex-col lg:flex-row gap-12 items-center justify-center max-w-7xl md:justify-between text-white">
				<p className="font-bold text-center text-xl md:text-2xl">
					Teve algum problema?<br />
					Ainda tem dúvida?<br />
					Não hesite, entre em contato!
				</p>

				<ul
					aria-label="Links de contato"
					className="flex flex-col gap-0 place-items-center text-center text-lg md:text-2xl font-bold"
				>
					<li>contato@redacaonline.com.br</li>
					<li>concursoderedacao@redacaonline.com.br</li>
				</ul>

				<div className="flex flex-col indicator place-items-center lg:place-items-end">
					<Image
						alt="Chamex"
						className="max-h-[150px] max-w-[175px] md:max-w-[250px] object-cover"
						src={LogoChamexWhite}
						width={175}
					/>

					<a className="font-bold text-lg md:text-xl" href="https://institutochamex.com.br">
						institutochamex.com.br
					</a>
				</div>
			</div>
		</footer>
	);
};
