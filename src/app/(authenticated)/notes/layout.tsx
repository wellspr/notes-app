import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "My Notes | Notes App",
	description: "Notes App for managing your notes",
};

export default function NotesPageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    );
}