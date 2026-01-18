"use client";

import { useState } from "react";
import { Descendant } from "slate";
import SlateEditor from "./slateEditor";
import { useAuth } from "@/context/authContext";
import { createNote } from "@/actions/notesActions";
import { redirect } from "next/navigation";
import { paths } from "@/utils/paths";

const initialValue: Descendant[] = [
    {
        type: "paragraph",
        children: [{ text: "" }],
    },
];

export default function NoteWriter() {

    const [noteContent, setNoteContent] = useState<Descendant[]>(initialValue);

    const [noteTitle, setNoteTitle] = useState<string>("Untitled Note");

    const { user } = useAuth();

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
                    onClick={async () => {
                        if (user) {
                            const noteData = {
                                title: noteTitle,
                                content: JSON.stringify(noteContent),
                                userId: user.id
                            };
                            const newNote = await createNote(noteData);

                            if (!!newNote) {
                                /* Either redirect to the details page... */
                                //redirect(paths.noteDetail(newNote.id));

                                /* ...or to the edit page */
                                redirect(paths.editNote(newNote.id));
                            }
                        }
                    }}>
                    Save
                </button>
            }
        />
    );
}