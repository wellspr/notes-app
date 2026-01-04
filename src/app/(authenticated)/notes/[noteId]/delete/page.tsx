import { deleteNote } from "@/actions/notesActions";
import { paths } from "@/utils/paths";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function NoteDeletePage({ params }: { params: Promise<{ noteId: string }> }) {

    const { noteId } = (await params);

    const deleteAction = async () => {
        "use server";
        await deleteNote(noteId);
        redirect(paths.notes);
    };

    return (
        <div>
            <h2>Deleting note {noteId}</h2>

            <p>Are you sure you want to delete this note?</p>

            <form action={deleteAction}>
                <button type="submit">Yes, delete</button>
                {" "}
                <Link href={paths.noteDetail(noteId)}>
                    No, go back
                </Link>
            </form>

        </div>
    );
}