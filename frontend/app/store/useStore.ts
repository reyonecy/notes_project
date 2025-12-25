import { create } from "zustand";

// In Note interface we defiend the structure and the vields data types .
interface Note {
  id: number;
  title: string;
  content: string;
  owner: string;
}

// This is for the useStore function
interface Store {
  token: string | null;
  notes: Note[];
  setToken: (token: string | null) => void;
  setNotes: (notes: Note[]) => void;
  addNote: (note: Note) => void;
}

export const useStore = create<Store>((set) => ({
    token: typeof window !== "undefined" ? localStorage.getItem("token"):null,
    notes:[],
    setToken: (token)=>{
        if(token) localStorage.setItem("token",token)
        else localStorage.removeItem("token");
    set({token})
    },
    setNotes: (notes)=> set({notes}),
    addNote: (note)=>set((state)=>({notes: [...state.notes,note]}))
}));
