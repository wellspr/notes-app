import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

//export const metadata: Metadata = {
//	title: "Note | Notes App",
//	description: "Notes App for managing your notes",
//};

export async function generateMetadata({params}: { params: Promise<{ noteId: string }> }): Promise<Metadata> {

    const { noteId } = (await params);

    const note = await prisma.note.findUnique({
        where: { id: noteId }
    });

    if (!note) {
        return {
            title: "Note Not Found | Notes App",
            description: "Notes App for managing your notes",
        };
    }

    return {
        title: `${note.title} | Notes App`,
        description: "Notes App for managing your notes",
    };
}

export default function NotePageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    );
}