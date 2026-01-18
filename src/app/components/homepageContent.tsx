import { paths } from "@/utils/paths";
import Link from "next/link";
import "./homepageContent.scss";

export default function HomepageContent() {
    return (
        <div className="cards">
            <div className="card">
                <Link className="card__link" href={paths.notes}>Notes</Link>
            </div>
            <div className="card">
                <Link className="card__link" href={paths.dashboard}>Dashboard</Link>
            </div>
        </div>
    );
}