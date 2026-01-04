"use server";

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

export const getNotes = async (userId: string) => {

    try {

        const notes = await prisma.note.findMany({
            where: {
                userId: userId
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        await prisma.$disconnect();

        return notes;

    } catch (error) {
    
        console.error("Error fetching notes:", error);
    
        await prisma.$disconnect();
    
        process.exit(1);
    }

}

export const getNoteById = async (noteId: string) => {

    try {

        const note = await prisma.note.findUnique({
            where: {
                id: noteId
            }
        });

        await prisma.$disconnect();

        return note;

    } catch (error) {
    
        console.error("Error fetching note by ID:", error);
    
        await prisma.$disconnect();
    
        process.exit(1);
    }

}

export const deleteNote = async (noteId: string) => {

    try {

        const deletedNote = await prisma.note.delete({
            where: {
                id: noteId
            }
        });

        await prisma.$disconnect();

        return deletedNote;

    } catch (error) {
    
        console.error("Error deleting note:", error);
    
        await prisma.$disconnect();
    
        process.exit(1);
    }

}

export const updateNote = async (noteId: string, updatedData: Partial<NoteData>) => {

    try {

        const updatedNote = await prisma.note.update({
            where: {
                id: noteId
            },
            data: updatedData
        });

        await prisma.$disconnect();

        return updatedNote;

    } catch (error) {
    
        console.error("Error updating note:", error);
    
        await prisma.$disconnect();
    
        process.exit(1);
    }

}