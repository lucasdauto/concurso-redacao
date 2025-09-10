export type StudentClassProps = {
	id: number;
	name: string;
	external_id: null | string;
	created_at: string;
	deleted_at: null | string;
};

export type ClassesDTO = Array<StudentClassProps>;
