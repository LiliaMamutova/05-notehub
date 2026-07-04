import axios, {type AxiosInstance} from "axios";
import type {CreateNotesParams, Note} from "../types/note.ts";

const PER_PAGE = 10;

export interface NoteServiceResponse {
    notes: Note[];
    totalPages: number;
}

export interface FetchNotesParams {
    search: string;
    page: number;
}

const api: AxiosInstance = axios.create({
    baseURL: "https://notehub-public.goit.study/api",
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`
    }
})

export const fetchNotes = async ({search, page}: FetchNotesParams): Promise<NoteServiceResponse> => {
    const { data } = await api.get<NoteServiceResponse>("/notes", {
        params: {
            search,
            page,
            perPage: PER_PAGE,
        }
    });
    return data;
}

export const createNote = async (noteData: CreateNotesParams): Promise<Note> => {
    const { data } = await api.post<Note>("/notes", noteData);
    return data;
}

export const deleteNote = async (id: string): Promise<Note> => {
    const { data } = await api.delete<Note>(`/notes/${id}`);
    return data;
}