import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Dashboard | Notes App",
	description: "Notes App for managing your notes",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            {children}
        </div>
    );
}