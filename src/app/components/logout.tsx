import { signOut } from "../actions";

export default async function LogoutComponent() {
    return (
        <div>
            <form action={signOut}>
                <button type="submit">Sign Out</button>
            </form>
        </div>
    );
}