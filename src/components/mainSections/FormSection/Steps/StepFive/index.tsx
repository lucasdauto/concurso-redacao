'use client';

import clsx from 'clsx';
import React from 'react';
import { useFormSection } from '@/hooks/useFormSection';
import { useSteps } from '@/hooks/useSteps';

export const StepFive = () => {
  const { formMethods } = useFormSection();
  const { activeStep } = useSteps();
  const { getValues } = formMethods;
  const values = getValues();

  // Função para obter as informações completas da unidade
  const getUnitLabel = () => {
    // Primeiro tenta buscar as informações completas armazenadas
    if (values.unitInfo && values.unitInfo.label) {
      return values.unitInfo.label;
    }
    
    // Fallback para o unitValue se não houver unitInfo
    return values.unit || 'Não selecionado';
  };

  const containerClassName = clsx(
    'grid w-full gap-4',
    activeStep !== 4 &&
      'pointer-events-none absolute inset-0 opacity-0 transition-opacity'
  );

  return (
    <div className={containerClassName}>
			<div className="alert alert-warning mt-4">
				Por favor, revise cuidadosamente todos os dados antes de concluir o envio da sua inscrição.
      </div>
      <h3 className="w-full text-xl font-bold">Confirmação dos Dados</h3>
      <div className="bg-base-200 rounded p-4 flex flex-col gap-2">
        <span><b>Nome:</b> {values.firstName} {values.lastName}</span>
        <span><b>CPF:</b> {values.document}</span>
        <span><b>Email:</b> {values.email}</span>
        <span><b>Data de Nascimento:</b> {values.birthday}</span>
        {/* <span><b>Gênero:</b> {values.gender}</span> */}
        {/* <span><b>Etnia:</b> {values.ethnicity}</span> */}
        {/* <span><b>Deficiência:</b> {values.disability?.join(', ') || 'Nenhuma'}</span> */}
        <span><b>CEP:</b> {values.zipCode}</span>
        <span><b>Estado:</b> {values.state}</span>
        <span><b>Cidade:</b> {values.city}</span>
        <span><b>Bairro:</b> {values.neighborhood}</span>
        <span><b>Endereço:</b> {values.address}</span>
        <span><b>Número:</b> {values.number}</span>
        <span><b>Complemento:</b> {values.complement}</span>
        <span><b>WhatsApp:</b> {values.whatsapp}</span>
        <span><b>Telefone:</b> {values.phone}</span>
        <span><b>Escola:</b> {getUnitLabel()}</span>
        <span><b>Turma:</b> {typeof values.classes?.value === 'number' ? values.classes?.label : values.classes?.value}</span>
        <span><b>Aceitou os termos:</b> {values.acceptTerms ? 'Sim' : 'Não'}</span>
      </div>
      
    </div>
  );
};