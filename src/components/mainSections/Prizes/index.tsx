import Image from 'next/image';
import Link from 'next/link';
import { FaFilePdf } from 'react-icons/fa';

import { Book, Cape, Letter, Notebook, Trophy } from '@/assets';

export const PrizesSection = () => {
  return (
    <section className="bg-[#0033BF] container-p flex items-center justify-center text-white w-full">
      <div className="flex flex-col items-center justify-center px-4 py-4">
        <div className="flex flex-col gap-8 md:gap-12 items-center">
          <h2 className="font-black text-[#F89C1C] text-3xl md:text-4xl">
            &#x3C; PREMIAÇÃO &#x3E;
          </h2>

          <div className="grid items-start gap-10 md:grid-cols-3 lg:grid-cols-5 px-16 md:px-0">
            <div className="flex flex-col items-center justify-center gap-2 w-full">
              <Image alt="Vale compras de livros" className="object-fill md:w-[150px]" src={Cape} width={150} />
              
              <span className="block text-center text-xl font-bold">
                Vales-compra de
              </span>
              
              <span className="block text-center font-bold text-yellow">
                R$ <span className="text-4xl">500,00</span>
              </span>
              
              <p className="max-w-md text-center text-sm">
                para a aquisição de livros para a{' '}
                <span className="font-bold">melhor nota</span> de cada estado e
                do Distrito Federal.
              </p>
            </div>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image alt="Vale compras de livros" className="object-fill md:w-[150px]" src={Trophy} width={150} />
              
              <span className="block text-center text-xl font-bold">
                Vales-compra de
              </span>
              
              <span className="block text-center font-bold text-yellow">
                R$ <span className="text-4xl">1.500,00</span>
              </span>
              
              <p className="max-w-md text-center text-sm">
                para a aquisição de livros para o{' '}
                <span className="font-bold">vencedor nacional</span>.
              </p>
            </div>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image alt="Vale compras de livros" className="object-fill md:w-[150px]" src={Book} width={150} />
              
              <span className="block text-center text-lg font-bold">
                Vales-compra de
              </span>
              
              <span className="block text-center font-bold text-yellow">
                R$ <span className="text-4xl">5.000,00</span>
              </span>
              
              <p className="max-w-md text-center text-sm">
                + dez caixas de papel A4 Chamex para cada uma das três escolas
                com{' '}
                <span className="font-bold">
                  o maior número de redações corrigidas
                </span>
                .
              </p>
            </div>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image alt="Vale compras de livros" className="object-fill md:w-[150px]" src={Letter} width={150} />
              
              <span className="block text-center text-xl font-bold">
                Vales-compra de
              </span>
              
              <span className="block text-center font-bold text-yellow">
                R$ <span className="text-4xl">300,00</span>
              </span>
              
              <p className="max-w-md text-center text-sm">
                para a aquisição de livros e um curso on-line de treinamento
                para correção de redações no modelo Enem para as{' '}
                <span className="font-bold">
                  20 escolas com o maior número de alunos inscritos.
                </span>
              </p>
            </div>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image alt="Vale compras de livros" className="object-fill md:w-[150px]" src={Notebook} width={150} />
              
              <span className="block text-center text-xl font-bold">
                Acesso a
              </span>
              
              <span className="block max-w-64 text-center text-xl font-bold text-yellow">
                um plano de videoaulas e correção de textos
              </span>
              
              <p className="max-w-md text-center text-sm">
                na plataforma do Redação Online aos{' '}
                <span className="font-bold">
                  100 melhores alunos ranqueados.
                </span>
              </p>
            </div>
          </div>
        
          {/* Links lado a lado com melhor espaçamento */}
          <div className='flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 w-full max-w-2xl'>
            <Link
              className="flex items-center gap-3 bg-black font-bold px-6 md:px-8 py-3 rounded-3xl text-lg md:text-2xl text-white transition w-fit hover:brightness-75 shadow-lg hover:shadow-xl"
              download="Edital - 50º Concurso de Redação.pdf"
              href="/pdf/Edital-50-Concurso-de-Redação.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFilePdf className="text-red-500 text-xl md:text-2xl" />
              Edital
            </Link>

            <Link
              className="flex items-center gap-3 bg-black font-bold px-6 md:px-8 py-3 rounded-3xl text-lg md:text-2xl text-white transition w-fit hover:brightness-75 shadow-lg hover:shadow-xl"
              download="1º Aditivo - 50º Concurso de Redação.pdf"
              href="/pdf/1-TERMO-ADITIVO–PARTICIPACAO-DE-ALUNOS-SURDOS.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFilePdf className="text-red-500 text-xl md:text-2xl" />
              1 Aditivo
            </Link>
          </div>

          <span className="block text-center text-lg md:text-xl font-bold">
            E mais: A FTD Educação é nossa parceira neste projeto, e irá premiar as melhores escolas com coleções de livros!
          </span>
        </div>
      </div>
    </section>
  );
};
