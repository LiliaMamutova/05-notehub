export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
    tag: string
}


export interface FetchNotesParams {
    search: string;
    page: number;
}

export interface CreateNotesParams {
    title: string;
    content: string;
    tag: string;
}
