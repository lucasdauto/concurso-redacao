/**
 * Remove all non-digit characters from the input string.
 *
 * @param {string} value - the input string to remove non-digit characters from
 * @return {string} the input string without any non-digit characters
 */
export const unMask = (value: string): string => {
	const newValue = value.replace(/\D/g, '');

	return newValue;
};
