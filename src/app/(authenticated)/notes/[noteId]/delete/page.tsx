import "./index.scss";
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
        <div className="delete-page">
            <h2>Deleting note</h2>

            <p>Are you sure you want to delete this note?</p>

            <form action={deleteAction}>
                <div className="buttons">
                    <button type="submit" className="button danger">
                        Yes, delete
                    </button>
                    {" "}
                    <Link href={paths.noteDetail(noteId)} className="button secondary">
                        No, go back
                    </Link>
                </div>
            </form>

        </div>
    );
}