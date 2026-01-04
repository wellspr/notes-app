"use client";

import { NoteData } from "@/actions/notesActions";
import { paths } from "@/utils/paths";
import Link from "next/link";
import SlateEditor from "./slateEditor";

export default function DisplayNotes({
    notes,
}: {
    notes: NoteData[];
}) {

    return (
        notes.map(note => {

            const content = JSON.parse(note.content);

            return (
                <div key={note.id}>
                    <h2>{note.title}</h2>

                    <SlateEditor
                        noteTitle={note.title}
                        noteContent={content}
                        mode="view"
                    />

                    <Link href={paths.noteDetail(String(note.id))}>View Note</Link>
                </div>
            );
        })
    );
}