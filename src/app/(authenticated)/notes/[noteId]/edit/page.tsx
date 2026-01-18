import "./index.scss";
import NoteEdit from "@/app/slateComponents/NoteEdit";
import { prisma } from "@/lib/prisma";
import { paths } from "@/utils/paths";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function NoteEditPage({ params }: { params: Promise<{ noteId: string }> }) {

    const { noteId } = (await params);

    const note = await prisma.note.findUnique({
        where: {
            id: noteId
        }
    });

    if (!note) {
        notFound();
    }

    return (
        <div className="edit-page">
            <div className="edit-page-container">
                <NoteEdit note={note} />

                <div>
                    <div className="buttons">
                        <Link href={paths.noteDetail(noteId)} className="button primary">
                            Back to Note
                        </Link>
                        <Link href={paths.deleteNote(noteId)} className="button danger">
                            Delete Note
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}