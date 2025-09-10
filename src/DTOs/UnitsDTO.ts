export interface Unit {
	id: string;
	name: string;
	city: string;
	state: string;
	external_id: number;
}

export type UnitsDTO = Unit[];
