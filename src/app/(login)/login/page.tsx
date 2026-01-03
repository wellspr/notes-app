"use server";

import LoginComponent from "@/app/components/login";

export default async function LoginPage() {
    return (
        <div>
            Please log in to access your notes.

            <LoginComponent />
        </div>
    );
}