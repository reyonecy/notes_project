import axios from "axios";
import { config } from "process";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

interface AuthResponse {
  access: string;
  refresh: string;
}

export interface Note {
  id: number;
  title: string;
  content: string;
  owner: string;
}

// This line of code helps to provide the token in every request.
//  No need to include the tokens as argument in other requests functions such  as login and getnotes.

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// This function is for user regiter api

export const registerUser = async (
  username: string,
  email: string,
  password: string
) => {
  const response = await API.post("auth/register/", {
    username,
    email,
    password,
  });
  return response.data;
};

// Api for login user
export const loginUSer = async (
  username: string,
  password: string
): Promise <AuthResponse> => {
  const response = await API.post("/auth/login/", {
    username,
    password,
  });
  return response.data
};
//  Api for getting the notes
export const getNotes = async (): Promise<Note[]>=>{
    const response = await API.get("notes/")
    return response.data
}


//  API to create the note

export const createNote = async (
    title:string,
    content:string
):Promise <Note> =>{
    const response = await API.post ("notes/",{
        title,
        content 
    })
    return response.data
}