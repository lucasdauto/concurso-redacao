import axios from 'axios';

export const redacaoApi = axios.create({
	baseURL: 'https://app.redacaonline.com.br/api',
	headers: {
		Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN_REDACAO_ONLINE}`,
	},
	params: {
		from: 'chamex',
	},
});
