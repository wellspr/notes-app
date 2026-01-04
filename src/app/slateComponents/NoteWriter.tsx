"use client";

import { useState } from "react";
import { Descendant } from "slate";
import SlateEditor from "./slateEditor";
import { useAuth } from "@/context/authContext";
import { createNote } from "@/actions/notesActions";

const initialValue: Descendant[] = [
    {
        type: "paragraph",
        children: [{ text: "A line of text in a paragraph." }],
    },
];

export default function NoteWriter() {

    const [noteContent, setNoteContent] = useState<Descendant[]>(initialValue);

    const [noteTitle, setNoteTitle] = useState<string>("New Note");

    const { user } = useAuth();

    return (
        <SlateEditor
            noteTitle={noteTitle}
            setNoteTitle={setNoteTitle}
            noteContent={noteContent}
            setNoteContent={setNoteContent}
            mode="edit"
        >
            <button onClick={() => {
                if (user) {
                    const noteData = {
                        title: noteTitle,
                        content: JSON.stringify(noteContent),
                        userId: user.id
                    };
                    createNote(noteData);
                }
            }}>Save</button>
        </SlateEditor>
    );
}