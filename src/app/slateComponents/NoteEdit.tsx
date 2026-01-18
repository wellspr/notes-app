"use client";

import { useState } from "react";
import { Descendant } from "slate";
import SlateEditor from "./slateEditor";
import { updateNote } from "@/actions/notesActions";
import { Note } from "../../../generated/prisma/client";

export default function NoteEdit({ note }: { note: Note }) {

    const [noteContent, setNoteContent] = useState<Descendant[]>(note.content ? JSON.parse(note.content) : [
        {
            type: "paragraph",
            children: [{ text: "" }],
        },
    ]);

    const [noteTitle, setNoteTitle] = useState<string>(note.title);

    return (
        <SlateEditor
            noteTitle={noteTitle}
            setNoteTitle={setNoteTitle}
            noteContent={noteContent}
            setNoteContent={setNoteContent}
            mode="edit"
            customSaveButton={
                <button
                    className="button success"
                    onClick={() => {
                        const updates = {
                            title: noteTitle,
                            content: JSON.stringify(noteContent),
                        };
                        updateNote(note.id, updates);
                    }}>
                    Save
                </button>
            }
        />
    );

}