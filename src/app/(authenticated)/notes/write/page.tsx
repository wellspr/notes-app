"use server";

import "./index.scss";
import NoteWriter from "@/app/slateComponents/NoteWriter";

export default async function WritePage() {
    return (
        <div className="write-page">
            <div className="note-writer-container">
                <NoteWriter />
            </div>
        </div>
    );
}