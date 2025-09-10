/**
 * Validates a phone number.
 * @param telefone - The phone number to validate.
 * @returns True if the phone number is valid, false otherwise.
 */
export function isValidPhone(telefone: string | null | undefined): boolean {
	if (!telefone) {
		return false;
	}

	const tempTelefone = telefone.replace(/\D/g, '');

	if (tempTelefone.length < 10 || tempTelefone.length > 11) {
		return false;
	}

	if (
		tempTelefone.length === 11 &&
		parseInt(tempTelefone.substring(2, 3), 10) !== 9
	) {
		return false;
	}

	for (let n = 0; n < 10; n++) {
		if (
			tempTelefone === new Array(11).join(String(n)) ||
			tempTelefone === new Array(12).join(String(n))
		) {
			return false;
		}
	}

	const validDDDCode = [
		11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35,
		37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 64, 63,
		65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88,
		89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
	];

	if (validDDDCode.indexOf(parseInt(tempTelefone.substring(0, 2), 10)) === -1) {
		return false;
	}

	if (new Date().getFullYear() >= 2017) {
		if (tempTelefone.length === 10) {
			return (
				[2, 3, 4, 5, 7].indexOf(parseInt(tempTelefone.substring(2, 3), 10)) !==
				-1
			);
		}
	}

	return true;
}
