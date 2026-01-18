"use server";

import "./index.scss";
import { getNotes } from "@/actions/notesActions";
import { getSession } from "@/actions/authActions";
import DisplayNotes from "@/app/slateComponents/displayNotes";

export default async function NotesPage() {

    const session = await getSession();

    const allNotes = await getNotes(session!.user.id);

    return (
        <div className="notespage">
            <DisplayNotes notes={allNotes} />
        </div>
    );
}
