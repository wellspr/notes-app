import { signOut } from "../../actions/authActions";

export default function LogoutComponent() {
    return (
        <div>
            <form action={signOut}>
                <button type="submit">Sign Out</button>
            </form>
        </div>
    );
}