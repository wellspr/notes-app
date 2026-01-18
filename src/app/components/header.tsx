"use client";

import "./header.scss";
import { paths } from "@/utils/paths";
import Link from "next/link";
import LogoutComponent from "./logout";
import { useAuth } from "@/context/authContext";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {

    const { user } = useAuth();

    const { isDropdownOpen, toggleDropdown } = useDropdown();

    return (
        <header className="header">
            <h1 className="header__title">
                <Link href={paths.home}>Notes App</Link>
            </h1>

            <nav className="header__nav">
                <Link className="header__nav__link" href={paths.notes}>My Notes</Link>
                <Link className="header__nav__link" href={paths.writeNote}>Write a Note</Link>
            </nav>

            <div className="header__user-profile">
                <div className="header__user-profile__avatar" onClick={toggleDropdown}>
                    <Image src={user.image || "/default-avatar.png"} alt="User Avatar" width={40} height={40} />
                </div>
                {
                    isDropdownOpen &&
                    <div className="header__user-profile__dropdown">
                        <p>Signed in as {user.email}</p>
                        <LogoutComponent />
                    </div>
                }
            </div>
        </header>
    );
}

const useDropdown = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.header__user-profile')) {
                setIsDropdownOpen(false);
            }
        };

        const handleEscapeKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);

        document.addEventListener('keydown', handleEscapeKey);

        return () => {
            document.removeEventListener('click', handleClickOutside);
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, []);

    return { isDropdownOpen, toggleDropdown };
}