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
        <div>
            <NoteEdit note={note} />

            <div>
                <Link href={paths.noteDetail(noteId)}>
                    Back to Note
                </Link> {" | "}
                <Link href={paths.deleteNote(noteId)}>
                    Delete Note
                </Link>
            </div>
        </div>
    );
}