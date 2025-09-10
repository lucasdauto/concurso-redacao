import React from 'react';

export const maskDate = (
	event: React.ChangeEvent<HTMLInputElement>
): string => {
	const value = event.target.value.replace(/\D/g, '').substring(0, 8);
	const formattedValue = value
		.replace(/(\d{2})(\d)/, '$1/$2')
		.replace(/(\d{2})(\d)/, '$1/$2')
		.replace(/(\d{4})/, '$1');

	return formattedValue;
};
