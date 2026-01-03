"use client";

import { paths } from "@/utils/paths";
import Link from "next/link";
import LogoutComponent from "./logout";
import { useAuth } from "@/context/authContext";
import Image from "next/image";

export default function Header() {

    const {session, user} = useAuth();

    return (
        <header>
            <h1>Notes App</h1>

            <nav>
                <Link href={paths.notes}>My Notes</Link> {  " | "}
                <Link href={paths.writeNote}>Write a Note</Link>
            </nav>

            <Image src={user.image || "/default-avatar.png"} alt="User Avatar" width={40} height={40} />
            <p>Signed in as {user.email}</p>
            <LogoutComponent />

        </header>
    );
}