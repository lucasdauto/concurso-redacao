import './globals.css';
import 'react-toastify/dist/ReactToastify.css';

import type { Metadata, Viewport } from 'next';
import { Nunito } from 'next/font/google';
import React from 'react';

import { Footer, Header } from '@/components';
import Providers from '@/utils/providers';

const nunito = Nunito({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: '50° Concurso de redação',
	description:
		'O Instituto Chamex tem o propósito de encorajar, por meio da educação, o uso da criatividade como fonte de soluções transformadoras para o mundo e para a sociedade.',
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
		},
	},
};

export const viewport: Viewport = {
	colorScheme: 'light',
	themeColor: '#ffffff',
	width: 'device-width',
	initialScale: 1,
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html className="scroll-smooth" data-theme="light" lang="pt">
			<body className={nunito.className}>
				<Providers>
					<Header />

					{children}

          {/* <WinnersSection
						title="Resultado da Banca Final do dia 04/12/2024"
						message=""
						tableId='nationalWinners'
						items={nationalWinners}
					/>

					<WinnersSection
						title="Alunos vencedores por Estado e o Distrito Federal (resultado final)"
						message="Atenção: conforme edital do concurso item 4.1.1 letras “a” e “c” o vencedor nacional e os 3 finalistas só serão classificados após participarem da banca online que ocorrerá dia 26/11/2024, obedecendo o item 3.5.9 do edital do concurso. Fiquem atentos aos seus e-mails e celulares para maiores informações."
						tableId='winner27State'
						items={winner27State}
					/>
					<WinnersSection
						title='100 melhores alunos ranqueados no concurso de redação (resultado final)'
						message='Atenção: Conforme edital e aditamentos, os prêmios serão enviados para o e-mail utilizado na inscrição do Concurso até o dia 30/04/2025. Por favor, fique atento ao e-mail, inclusive caixa de spam.'
						tableId='winner100'
						items={winner100}
					/>

					<WinnersSection 
						title='3 escolas com maior número de redações enviadas/corrigidas'
						message='Atenção: Conforme edital e aditamentos, os prêmios das 3 escolas, serão disponibilizados por e-mail e as caixas de papel chegarão na escola, ambos até o dia 30/04/2025. Antes disso, a equipe entrará em contato com as escolas vencedoras, para coletar os dados necessários aos envios dos prêmios. Por favor, fique atento ao e-mail, inclusive caixa de spam.'
						tableId='winner3School'
						items={winner3school}
					/>

					<WinnersSection
						title='20 escolas com maior número de alunos inscritos'
						message='Atenção: Conforme edital e aditamentos, os prêmios das 20 escolas, serão disponibilizados por e-mail até o dia 30/04/2025. Antes disso, a equipe entrará em contato com as escolas vencedoras (por e-mail e/ou telefone) para coletar os dados necessários antes dos envios dos prêmios. Por favor, fique atento ao e-mail, inclusive caixa de spam.'
						tableId='winner20school'
						items={winner20school}
						/> */}

					<Footer />
				</Providers>
			</body>
		</html>
	);
}

export const nationalWinners = [
  { "rank": 1, "name": "1º Colocado (Vencedora Nacional) - Julianna Teixeira Da Costa  Rocha", "state": ""},
  { "rank": 2, "name": "2º Colocado - Arthur Valliate", "state": ""},
  { "rank": 3, "name": "3º Colocado - Ísis  Maria Ass", "state": ""},
];


export const winner27State = [
  { "rank": 1, "name": "Ana Carolina Sales Dos Santos", "school": "ESC INTEGRAL ESTER MAIA DE OLIVEIRA", "state": "" },
  { "rank": 2, "name": "Maria Eduarda Rodrigues Dos Santos", "school": "ESCOLA ESTADUAL N SRA DA CONCEICAO", "state": "" },
  { "rank": 3, "name": "Ederson De Souza Auzier", "school": "ESCOLA ESTADUAL ANTONIO DE LUCENA BITTENCOURT", "state": "" },
  { "rank": 4, "name": "Andrielly Cristina Dos Santos Mendes", "school": "ESC EST PROF ANTONIO FERREIRA LIMA NETO", "state": "" },
  { "rank": 5, "name": "Júlia Silva Ferreira", "school": "COLEGIO ESTADUAL NELSON MANDELA TEMPO INTEGRAL", "state": "" },
  { "rank": 6, "name": "Maria Rita Da Silva Santos", "school": "EEMTI FIGUEIREDO CORREIA", "state": "" },
  { "rank": 7, "name": "Nathalia Barboza Martins", "school": "CEM SETOR OESTE", "state": "" },
  { "rank": 8, "name": "Edmara Assad Lourenço", "school": "EEEFM LIONS SEBASTIAO PAIVA VIDAURRE", "state": "" },
  { "rank": 9, "name": "Lucas Emanuel Minas Ferreira", "school": "ESCOLA ESTADUAL GUARIROBA", "state": "" },
  { "rank": 10, "name": "Arthur Valliate", "school": "CENTRO DE ENSINO DEPUTADO LUIZ ROCHA", "state": "" },
  { "rank": 11, "name": "Mateus Dias", "school": "EE JOAO PAULO I", "state": "" },
  { "rank": 12, "name": "Ana Vitória Rodrigues Moreira", "school": "EE FERNANDO CORREA", "state": "" },
  { "rank": 13, "name": "Joaquim Alencar De Assunção", "school": "EE DA POLICIA MILITAR TIRADENTES CABO ISRAEL WESLEY PRADO DE ALMEIDA", "state": "" },
  { "rank": 14, "name": "Lorrane Silva", "school": "EEEM WALDEMAR LINDERMAYER", "state": "" },
  { "rank": 15, "name": "Julianna Teixeira Da Costa Rocha", "school": "EEEM PROF ODILON DE FIGUEIREDO", "state": "" },
  { "rank": 16, "name": "Tássio Santana Amaral Nascimento", "school": "ESCOLA DE REFERENCIA EM ENSINO MEDIO DON VIEIRA", "state": "" },
  { "rank": 17, "name": "José De Alencar", "school": "CETI PROF CLEONICE DE CASTRO TELES", "state": "" },
  { "rank": 18, "name": "Isadora Caroline Alves De Araujo", "school": "1 CENTENARIO C E C M EF M", "state": "" },
  { "rank": 19, "name": "Thaina Leticia Gomes Ribeiro", "school": "CE PROFESSORA VANILDE NATALINO MATTOS", "state": "" },
  { "rank": 20, "name": "Genezia Emanuelly Fernandes De Araujo", "school": "ESCOLA ESTADUAL AMARO CAVALCANTI", "state": "" },
  { "rank": 21, "name": "Ana Clara Mesquita Pereira", "school": "EEEM MAJOR GUAPINDAIA", "state": "" },
  { "rank": 22, "name": "Júlia Beatriz Oliveira Souza", "school": "COLEGIO MILITAR ESTADUAL DE ENSINO FUNDAMENTAL E MEDIO CEL PM DERLY LUIZ VIEIRA BORGES", "state": "" },
  { "rank": 23, "name": "Mariana Gediel", "school": "COL ESTADUAL HENRIQUE EMILIO MEYER", "state": "" },
  { "rank": 24, "name": "Giovanna Belizario Machado", "school": "COLEGIO POLICIAL MILITAR FELICIANO NUNES PIRES", "state": "" },
  { "rank": 25, "name": "Guilherme Santos Reis", "school": "CENTRO DE EXCELENCIA EPIFANIO DORIA", "state": "" },
  { "rank": 26, "name": "Ísis Maria Ass", "school": "SEBASTIAO DE OLIVEIRA ROCHA PROFESSOR", "state": "" },
  { "rank": 27, "name": "Geovana Campelo Costa", "school": "COLEGIO ESTADUAL DOM ALANO MARIE DU NODAY", "state": "" }
]
;

export const winner100 = [
  { "rank": 1, "name": "Juliana Barbosa", "school": "", "state": "" },
  { "rank": 2, "name": "Maria Aryana Firmino Mariz", "school": "", "state": "" },
  { "rank": 3, "name": "Evelline Maria Freitas Felício", "school": "", "state": "" },
  { "rank": 4, "name": "Jullya Evillyn Gomes Dos Santos Silva", "school": "", "state": "" },
  { "rank": 5, "name": "Pedro Victor Almeida Rocha", "school": "", "state": "" },
  { "rank": 6, "name": "Eliza Maria Felix Barbosa", "school": "", "state": "" },
  { "rank": 7, "name": "Laura Alcântara De Lima", "school": "", "state": "" },
  { "rank": 8, "name": "Eric Gabriel Lima Santos", "school": "", "state": "" },
  { "rank": 9, "name": "Eduardo Martins Da Silva", "school": "", "state": "" },
  { "rank": 10, "name": "Estella Santana", "school": "", "state": "" },
  { "rank": 11, "name": "Nívia Maria", "school": "", "state": "" },
  { "rank": 12, "name": "Maria Sthefany", "school": "", "state": "" },
  { "rank": 13, "name": "Jamilly Rodrigues Virgínio", "school": "", "state": "" },
  { "rank": 14, "name": "Flávia Larissa", "school": "", "state": "" },
  { "rank": 15, "name": "Letícia Lima Silva", "school": "", "state": "" },
  { "rank": 16, "name": "Devid Alves", "school": "", "state": "" },
  { "rank": 17, "name": "Antony Gabriel Carvalho Dos Reis", "school": "", "state": "" },
  { "rank": 18, "name": "Italo Davi Andrade De Almeida", "school": "", "state": "" },
  { "rank": 19, "name": "Stefhany Julia Alves", "school": "", "state": "" },
  { "rank": 20, "name": "Kauan Pedrosa Galdino", "school": "", "state": "" },
  { "rank": 21, "name": "Yasmim Amorim", "school": "", "state": "" },
  { "rank": 22, "name": "Thiago Galdino", "school": "", "state": "" },
  { "rank": 23, "name": "José Mateus Maciel Pereira", "school": "", "state": "" },
  { "rank": 24, "name": "Otávio Linhares", "school": "", "state": "" },
  { "rank": 25, "name": "Allyson Azevedo", "school": "", "state": "" },
  { "rank": 26, "name": "Maria De Fátima Kaylane Rodrigues De Mesquita", "school": "", "state": "" },
  { "rank": 27, "name": "Clara Danielle Silva Lima", "school": "", "state": "" },
  { "rank": 28, "name": "Júlya Oliveira", "school": "", "state": "" },
  { "rank": 29, "name": "Anna Luysa Sabino Da Silva", "school": "", "state": "" },
  { "rank": 30, "name": "Vinícius Gabriel", "school": "", "state": "" },
  { "rank": 31, "name": "José Paulo Pessoa Morais", "school": "", "state": "" },
  { "rank": 32, "name": "Wemily Guimarães Silva", "school": "", "state": "" },
  { "rank": 33, "name": "Isac Lima De Moura", "school": "", "state": "" },
  { "rank": 34, "name": "Maria Vitória Almeida Caminho", "school": "", "state": "" },
  { "rank": 35, "name": "Karinny Souto", "school": "", "state": "" },
  { "rank": 36, "name": "Nayra Medeiros De Castro", "school": "", "state": "" },
  { "rank": 37, "name": "Maria Tereza Rodrigues", "school": "", "state": "" },
  { "rank": 38, "name": "Andriel Vieira", "school": "", "state": "" },
  { "rank": 39, "name": "Maria Eduarda Medeiros Nóbrega", "school": "", "state": "" },
  { "rank": 40, "name": "Maria Rita Da Silva Santos", "school": "", "state": "" },
  { "rank": 41, "name": "Evyla Da Rocha Teixeira", "school": "", "state": "" },
  { "rank": 42, "name": "Thiago Santos Almdeida", "school": "", "state": "" },
  { "rank": 43, "name": "Larissa Kohl", "school": "", "state": "" },
  { "rank": 44, "name": "Emanuel Pereira Silva", "school": "", "state": "" },
  { "rank": 45, "name": "Bruno Emigdio Simon Alfaia", "school": "", "state": "" },
  { "rank": 46, "name": "Yara Costa", "school": "", "state": "" },
  { "rank": 47, "name": "Ana Larissa Reginalda Dias", "school": "", "state": "" },
  { "rank": 48, "name": "Kauane Vitória Marques Pessoa Marques", "school": "", "state": "" },
  { "rank": 49, "name": "Manuela Locatelli", "school": "", "state": "" },
  { "rank": 50, "name": "Maria Evylle Beserra Da Silva", "school": "", "state": "" },
  { "rank": 51, "name": "Rebeca Izabel De Farias Silva", "school": "", "state": "" },
  { "rank": 52, "name": "Letícia Costa Targino", "school": "", "state": "" },
  { "rank": 53, "name": "Tamara Milke Wagemacher", "school": "", "state": "" },
  { "rank": 54, "name": "Kamille Victoria", "school": "", "state": "" },
  { "rank": 55, "name": "Amanda E. Reis Silva", "school": "", "state": "" },
  { "rank": 56, "name": "Sarah Rodrigues", "school": "", "state": "" },
  { "rank": 57, "name": "Tamires Estefani", "school": "", "state": "" },
  { "rank": 58, "name": "Ana Beatriz Da Silva De Souza", "school": "", "state": "" },
  { "rank": 59, "name": "Verônica Sales", "school": "", "state": "" },
  { "rank": 60, "name": "Josiane De Castro Nascimento", "school": "", "state": "" },
  { "rank": 61, "name": "Samuel Da Silva Soares", "school": "", "state": "" },
  { "rank": 62, "name": "Maria Clara Paulino Costa", "school": "", "state": "" },
  { "rank": 63, "name": "Thiago Victor", "school": "", "state": "" },
  { "rank": 64, "name": "Ana Luiza Rodrigues De Oliveira Luiza", "school": "", "state": "" },
  { "rank": 65, "name": "Renata Batista Pergentino", "school": "", "state": "" },
  { "rank": 66, "name": "Heloiza Almeida", "school": "", "state": "" },
  { "rank": 67, "name": "Rayssa Luciano Batista", "school": "", "state": "" },
  { "rank": 68, "name": "José Alan Coelho Gonçalves", "school": "", "state": "" },
  { "rank": 69, "name": "Ronny Coura De Lima", "school": "", "state": "" },
  { "rank": 70, "name": "Marcosfran Epifanio Guimarães Santinho", "school": "", "state": "" },
  { "rank": 71, "name": "Claudielle Lima", "school": "", "state": "" },
  { "rank": 72, "name": "Nicolly Beatriz Barrêto", "school": "", "state": "" },
  { "rank": 73, "name": "Dominike Evilyn", "school": "", "state": "" },
  { "rank": 74, "name": "Maria Dantas", "school": "", "state": "" },
  { "rank": 75, "name": "Sabrina Do Nascimento Melo", "school": "", "state": "" },
  { "rank": 76, "name": "Ana Lucia Da Silva Ana", "school": "", "state": "" },
  { "rank": 77, "name": "Maria Eduarda Borchardt", "school": "", "state": "" },
  { "rank": 78, "name": "Julia Lima Rossa", "school": "", "state": "" },
  { "rank": 79, "name": "Isaías Rodrigues", "school": "", "state": "" },
  { "rank": 80, "name": "Isabelle Manuela Santos", "school": "", "state": "" },
  { "rank": 81, "name": "Cauã De Lima Silva", "school": "", "state": "" },
  { "rank": 82, "name": "Maria Júlia Rodrigues Dos Santos", "school": "", "state": "" },
  { "rank": 83, "name": "Yasmim Barbosa", "school": "", "state": "" },
  { "rank": 84, "name": "Maria Clara De Oliveira Silva", "school": "", "state": "" },
  { "rank": 85, "name": "José Eduardo Custódio Moisés", "school": "", "state": "" },
  { "rank": 86, "name": "Maria Renally De Queiroz Silva Queiroz", "school": "", "state": "" },
  { "rank": 87, "name": "Laíssa Morais", "school": "", "state": "" },
  { "rank": 88, "name": "Nicolly Fernandes", "school": "", "state": "" },
  { "rank": 89, "name": "Letícia Andrade", "school": "", "state": "" },
  { "rank": 90, "name": "Devid Alves", "school": "", "state": "" },
  { "rank": 91, "name": "Maria Eduarda Santana Gomes", "school": "", "state": "" },
  { "rank": 92, "name": "Davdi Anderson", "school": "", "state": "" },
  { "rank": 93, "name": "Thaisa Natália Silva Guimarães", "school": "", "state": "" },
  { "rank": 94, "name": "Rennan Ferreira Martins", "school": "", "state": "" },
  { "rank": 95, "name": "José Neto Gonçalves Soares", "school": "", "state": "" },
  { "rank": 96, "name": "Riquelme Monteiro", "school": "", "state": "" },
  { "rank": 97, "name": "Ana Luiza Conceição De Araújo", "school": "", "state": "" },
  { "rank": 98, "name": "Jorge Wagner Belo De Sousa Wagner", "school": "", "state": "" },
  { "rank": 99, "name": "Maria Eduarda Ferreira Dos Santos", "school": "", "state": "" },
  { "rank": 100, "name": "Maria Fernanda Sousa Gaudêncio", "school": "", "state": "" },
  { "rank": 101, "name": "João Pedro", "school": "", "state": "" },
  { "rank": 102, "name": "Maria Dhamyres", "school": "", "state": "" },
  { "rank": 103, "name": "Mariana Targino", "school": "", "state": "" },
  { "rank": 104, "name": "Lays Gabrielle Da Silva Gonçalves", "school": "", "state": "" },
  { "rank": 105, "name": "Ana Bárbara Andrade Ribeiro", "school": "", "state": "" },
  { "rank": 106, "name": "Rian Sousa Costa", "school": "", "state": "" }
];

export const winner20school = [
  { "rank": 1, "name": "ECI MESTRE JULIO SARMENTO", "school": "", "state": "" },
  { "rank": 2, "name": "INSTITUTO ESTADUAL DE EDUCACAO CIENCIA E TECNOLOGIA DO MA - IEMA PLENO COROATA", "school": "", "state": "" },
  { "rank": 3, "name": "ECIT ELPIDIO DE ALMEIDA", "school": "", "state": "" },
  { "rank": 4, "name": "EEEFM SENADOR JOSE GAUDENCIO", "school": "", "state": "" },
  { "rank": 5, "name": "ESCOLA TECNICA ESTADUAL CICERO DIAS", "school": "", "state": "" },
  { "rank": 6, "name": "ECI OBDULIA DANTAS", "school": "", "state": "" },
  { "rank": 7, "name": "EE JOAO PAULO I", "school": "", "state": "" },
  { "rank": 8, "name": "CENTRO EDUCA MAIS PAULO VI", "school": "", "state": "" },
  { "rank": 9, "name": "CETI PROF CLEONICE DE CASTRO TELES", "school": "", "state": "" },
  { "rank": 10, "name": "ECI JOAO URSULO", "school": "", "state": "" },
  { "rank": 11, "name": "ECI DR TERCILIO TEIXEIRA DA CRUZ", "school": "", "state": "" },
  { "rank": 12, "name": "EEMTI FIGUEIREDO CORREIA", "school": "", "state": "" },
  { "rank": 13, "name": "CENTRO EDUCA MAIS DAYSE GALVAO DE SOUSA", "school": "", "state": "" },
  { "rank": 14, "name": "COLEGIO ESTADUAL NELSON MANDELA TEMPO INTEGRAL", "school": "", "state": "" },
  { "rank": 15, "name": "EEEM MAJOR GUAPINDAIA", "school": "", "state": "" },
  { "rank": 16, "name": "COLEGIO MILITAR ESTADUAL DE ENSINO FUNDAMENTAL E MEDIO CEL PM DERLY LUIZ VIEIRA BORGES", "school": "", "state": "" },
  { "rank": 17, "name": "ESCOLA DE REFERENCIA EM ENSINO MEDIO PRESIDENTE MEDICI", "school": "", "state": "" },
  { "rank": 18, "name": "CENTRO DE EXCELENCIA EPIFANIO DORIA", "school": "", "state": "" },
  { "rank": 19, "name": "EURO ALBINO DE SOUZA ETEC", "school": "", "state": "" },
  { "rank": 20, "name": "EE JOAO PONCE DE ARRUDA", "school": "", "state": "" }
];

export const winner3school = [
  { "rank": 1, "name": "EEEM WALDEMAR LINDERMAYER - Novo Progresso", "school": "", "state": "Novo Progresso" },
  { "rank": 2, "name": "EE FERNANDO CORREA - Três Lagoas", "school": "", "state": "Três Lagoas" },
  { "rank": 3, "name": "ESCOLA ESTADUAL N SRA DA CONCEICAO - Craíbas", "school": "", "state": "Craíbas" }
]
;
