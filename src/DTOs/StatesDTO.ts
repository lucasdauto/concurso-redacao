export interface StateProps {
	readonly nome: string;
	readonly sigla: string;
	readonly id: number;
}

export type StatesDTO = Array<StateProps>;
