import "./index.scss";
import DisplaySingleNote from "@/app/slateComponents/displaySingleNote";
import { prisma } from "@/lib/prisma";
import { paths } from "@/utils/paths";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function NotePage({ params }: { params: Promise<{ noteId: string }> }) {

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
        <div className="note-page">
            <Link href={paths.notes}>
                Back to Notes
            </Link> {" | "}
            <Link href={paths.editNote(noteId)}>
                Edit Note
            </Link>

            <DisplaySingleNote note={note} />
        </div>
    );
}