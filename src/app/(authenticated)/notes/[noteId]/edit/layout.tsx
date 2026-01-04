import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Edit | Notes App",
	description: "Notes App for managing your notes",
};

export default function NoteEditPageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    );
}