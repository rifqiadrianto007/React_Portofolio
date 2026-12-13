import { useEffect, useState } from "react";
import { Award, CodeXml, House, LayoutGrid, Mail, UserRound } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
    { label: "Home", href: "#hero", icon: House },
    { label: "About", href: "#about", icon: UserRound },
    { label: "Skills", href: "#skills", icon: CodeXml },
    { label: "Projects", href: "#projects", icon: LayoutGrid },
    { label: "Experience", href: "#experience", icon: Award },
    { label: "Contact", href: "#contact", icon: Mail },
];

export const Navbar = () => {
    const [current, setCurrent] = useState("#hero");

    // Deteksi active section: whichever one crosses the line just above mid-screen.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries.find((e) => e.isIntersecting);
                if (entry) setCurrent(`#${entry.target.id}`);
            },
            { rootMargin: "-40% 0px -60% 0px" },
        );
        document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <header className="dock">
            <ThemeToggle />
            <nav className="dock__bar" aria-label="Sections" style={{ "--current": navItems.findIndex((item) => item.href === current) }}>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <a
                            key={item.href}
                            className="dock__item"
                            href={item.href}
                            aria-label={item.label}
                            aria-current={item.href === current ? "location" : undefined}>
                            <Icon aria-hidden="true" />
                        </a>
                    );
                })}
            </nav>
        </header>
    );
};
