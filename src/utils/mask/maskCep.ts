import React from 'react';

/**
 * Takes an input event and masks a Brazilian CEP (postal code) to the format XXXXX-XXX.
 *
 * @param {React.ChangeEvent<HTMLInputElement>} event - The input event containing the value to be formatted.
 * @return {string} The formatted Brazilian CEP.
 */
export const maskCep = (event: React.ChangeEvent<HTMLInputElement>): string => {
	const value = event.target.value.replace(/\D/g, '').substring(0, 8);

	const formattedValue = value.replace(/(\d{5})(\d)/, '$1-$2');

	return formattedValue;
};
