"use client";

import { createContext, useContext } from "react";
import type { Session, User } from "better-auth";

const AuthContext = createContext<{ session: Session, user: User } | null>(null);

export default function AuthProvider({
    children,
    session
}: {
    children: React.ReactNode,
    session: {session: Session, user: User} | null
}) {

    return (
        <AuthContext.Provider value={session}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}