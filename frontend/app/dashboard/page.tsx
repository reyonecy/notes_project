"use client";
import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";
import { useStore } from "../store/useStore";
import { getNotes, createNote } from "../services/api";

// For Icons
import PushPinIcon from '@mui/icons-material/PushPin';

export default function DashboardPage() {
  const router = useRouter();
  const token = useStore((state) => state.token);
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);
  const addNote = useStore((state) => state.addNote);

  // For the notes title and the content

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");


  // for styling the cards 

 const getRandomPastelColor = () => {
    const hues = [0, 30, 60, 90, 120, 180, 210, 240, 270, 300, 330];
    const hue = hues[Math.floor(Math.random() * hues.length)];
    return `hsl(${hue}, 70%, 85%)`;
  };
const [bgColor] = useState(() => getRandomPastelColor());
  

  // This use effect hook is for verifying if token of a user exists and if it does not then redirect to login
  useEffect(() => {
    if (!token) router.push("./login");
  }, [token, router]);

  // Only fetch the notes if the token exisits
  useEffect(() => {
    if (token)
      getNotes()
        .then((data) => setNotes(data))
        .catch(() => {
          router.push("./login");
        });
  }, [token, router, setNotes]);

  const handleAddNote = async () => {
    if (!title || !content) return;

    try {
      const newNote = await createNote(title, content);
      addNote(newNote);
      setTitle("");
      setContent("");
    } catch {
      alert("Failed to Create note");
    }
  };

  return (
    <div className="min-h-screeen bg-gray-100 p-6">
        <div className="grid grid-cols-[2fr_1fr] gap-6 p-4">
    <div className="grid grid-cols-2 gap-5 grid-4" >
        {notes.map((note) => (
          <div key={note.id} className="bg-white p-4 rounded  shadow hover:scale-105 transition " style={{backgroundColor:getRandomPastelColor()}}>
            <h2 className="text-xl font-bold border-b border-gray-400 pb-4"><span><PushPinIcon className="mr-2" color="primary"/></span>{note.title}</h2>
            <p className="text-black mt-6 mb-6">{note.content}</p>
          </div>
        ))}
      </div>
      <div className="mb-6 bg-white p-4 rounded shadow max-h-72">
          <h1 className="text-3xl mb-6 font-bold text-center">Create Note</h1>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full outline-none border rounded p-2 mb-4"
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 mb-4 outline-none border rounded"
        ></textarea>

        <button
          className="w-full bg-blue-600 rounded text-white p-2 mb-4 hover:scale-105 transition"
          onClick={handleAddNote}
        >
          Add Note
        </button>
      </div>

      
      </div>
    </div>
  );
}
