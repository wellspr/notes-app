import { signOut } from "../../actions";

export default function LogoutComponent() {
    return (
        <div>
            <form action={signOut}>
                <button type="submit">Sign Out</button>
            </form>
        </div>
    );
}