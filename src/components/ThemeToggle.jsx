import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

// index.html sets the initial class before first paint, so the page never flashes the wrong theme.
export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Read after mount: the prerendered HTML can't know the visitor's theme.
    useEffect(() => setIsDarkMode(document.documentElement.classList.contains("dark")), []);

    const toggleTheme = () => {
        const next = !isDarkMode;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDarkMode(next);
    };

    const Icon = isDarkMode ? Sun : Moon;
    return (
        <button
            type="button"
            className="dock__item dock__theme"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}>
            <Icon aria-hidden="true" />
        </button>
    );
};
