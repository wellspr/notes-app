"use server";

import "./index.scss";
import "./slate.scss";
import AuthProvider from "@/context/authContext";
import { redirect } from "next/navigation";
import { getSession } from "@/actions/authActions";
import { paths } from "@/utils/paths";
import Header from "../components/header";

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {

	const session = await getSession();

	if (session?.user) {
		return (
			<html lang="en">
				<body>
					<AuthProvider session={session}>
						<Header />
						<main>{children}</main>
					</AuthProvider>
				</body>
			</html>
		);
	}

	return redirect(paths.login);
}
