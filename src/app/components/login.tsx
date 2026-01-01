"use client";

import { signIn } from "@/lib/auth-client";

export default function LoginComponent () {
    return (
        <div>
            <button onClick={() => signIn.social({
                provider: "github",
            })}>
                Sign in with GitHub
            </button>
        </div>
    );
}