"use client";

import "./displaySingleNote.scss";
import { Note } from "../../../generated/prisma/client";
import SlateEditor from "./slateEditor";

export default function DisplaySingleNote({ note }: { note: Note }) {

    const content = JSON.parse(note.content);

    return (
        <div className="note-details">

            <div className="note-content">
                <h2>{note.title}</h2>
                <div>

                    <SlateEditor
                        noteTitle={note.title}
                        noteContent={content}
                        mode="view"
                    />
                </div>
            </div>
        </div>
    );
}