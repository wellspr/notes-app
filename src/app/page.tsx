"use server";

import { getSession } from "./actions";
import LoginComponent from "./components/login";
import LogoutComponent from "./components/logout";

export default async function Home() {

	const session = await getSession();

	if (session?.user) {
		return (
			<div>
				Welcome back, {session.user.name}!

				<LogoutComponent />
			</div>
		)
	}

	return (
		<div>
			Notes App
			<LoginComponent />
		</div>

	);
}
