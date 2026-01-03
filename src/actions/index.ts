"use server";

import { auth } from "@/lib/auth";
import { paths } from "@/utils/paths";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const getSession = async function () {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    return session;
}

export const signOut = async function () {
    await auth.api.signOut({
        headers: await headers(),
    });

    redirect(paths.login);
}