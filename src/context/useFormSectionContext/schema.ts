import * as yup from 'yup';

import { isValidCPF } from '@/utils/isValidCPF';
import { isValidPhone } from '@/utils/isValidPhone';

export const schema = yup.object({
	// validation for step1
	firstName: yup.string().required('Nome é obrigatório'),
	lastName: yup.string().required('Sobrenome é obrigatório'),
	document: yup
		.string()
		.test('cpf', 'CPF inválido', (value) => isValidCPF(value as string))
		.required('CPF é obrigatório!'),
	birthday: yup.string().required('Data de nascimento é obrigatório'),
	gender: yup.number().min(1).max(10).required('Selecione seu gênero'),
	ethnicity: yup.number().min(1).max(10).required('Selecione sua etnia'),
	disability: yup.array().of(yup.string()),
	ra: yup.string(),
	email: yup.string().email('Email inválido').required('Email é obrigatório'),
	// validation for step2
	zipCode: yup.string().required('CEP é obrigatório'),
	state: yup.string().required('Estado é obrigatório'),
	city: yup.string().required('Cidade é obrigatória'),
	neighborhood: yup.string().required('Bairro é obrigatório'),
	number: yup.string().required('Número é obrigatório'),
	address: yup.string().required('Endereço é obrigatório'),
	complement: yup.string(),
	// validation for step3
	whatsapp: yup
		.string()
		.test('phone', 'Número inválido', (value) => isValidPhone(value as string))
		.required('Whatsapp é obrigatório!'),
	phone: yup.string(),
	// validation for step4
	unit: yup.string(),
	classes: yup
		.object({
			value: yup.string().required(),
			label: yup.string().required(),
		})
		.required(),
	acceptTerms: yup
		.boolean()
		.oneOf([true], 'Termos devem ser aceitos para prosseguir')
		.required('Termos deve ser preenchido'),
});
