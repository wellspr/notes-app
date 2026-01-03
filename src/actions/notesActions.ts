import { prisma } from "@/lib/prisma";

export type NoteData = {
    id?: string;
    title: string;
    content: string;
    createdAt?: Date;
    updatedAt?: Date;
    userId: string;
}

export const createNote = async (noteData: NoteData) => {

    try {

        const newNote = await prisma.note.create({
            data: noteData
        });

        await prisma.$disconnect();

        return newNote;

    } catch (error) {
    
        console.error("Error creating note:", error);
    
        await prisma.$disconnect();
    
        process.exit(1);
    }

}