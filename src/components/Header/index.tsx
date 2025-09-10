/* eslint-disable jsx-a11y/no-noninteractive-tabindex */

'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';

import { LogoChamexRed, LogoFTD, LogoRedacao } from '@/assets';

export const Header = () => {
	const buttons = [
		<li key={0}>
			<Link href="#sobre">
				Sobre
			</Link>
		</li>,
		<li key={1}>
			<Link
				download="Edital - 50º Concurso de Redação.pdf"
				href="/pdf/Edital-50-Concurso-de-Redação.pdf"
				target="_blank"
				rel="noopener noreferrer"
			>
				Edital
			</Link>
		</li>,
		<li key={2}>
			<Link href="#contato">
				Contato
			</Link>
		</li>,
		<li key={3}>
			<Link href="https://app.redacaonline.com.br/concurso-chamex/aluno/login">
				Entrar
			</Link>
		</li>,
	];

	return (
		<header className="bg-white flex gap-4 items-center justify-end md:justify-center px-4 py-4 relative w-full z-[50]">
			<div className="flex items-center gap-2 md:hidden">
				<span className="text-xs">
					Realização:
				</span>

				<Image alt="Logo Instituto Chamex" className="w-16" src={LogoChamexRed} width={64} />
				<Image alt="Logo Redação Online" className="w-16" src={LogoRedacao} width={64} />
				<Image alt="Logo FTD Educação" className="w-10" src={LogoFTD} width={40} />
			</div>

			<div className="dropdown dropdown-end self-end md:hidden">
				<button
					className="border-2 btn-outline btn-warning btn-md m-1 px-4 rounded-lg text-xl text-warning-content"
					tabIndex={0}
					title="Abrir menu"
					type="button"
				>
					<GiHamburgerMenu />
				</button>

				<ul
					className="menu dropdown-content w-screen place-items-center rounded-box bg-[#4ABE9F] p-2 px-2 text-center font-black text-[#0033BF] shadow *:md:text-2xl"
					tabIndex={0}
				>
					{buttons}
				</ul>
			</div>

			<nav className="hidden items-center justify-center py-8 md:flex w-full">
				<ul className="flex items-center justify-center gap-6 font-bold text-[#0033BF] w-full">
					{buttons}
				</ul>
			</nav>
		</header>
	);
};
