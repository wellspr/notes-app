"use server";

import HomepageContent from "../components/homepageContent";

export default async function Home() {
	return (
		<div className="homepage">
			<HomepageContent />
		</div>
	);
}
