import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Delete | Notes App",
	description: "Notes App for managing your notes",
};

export default function NoteDeletePageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    );
}