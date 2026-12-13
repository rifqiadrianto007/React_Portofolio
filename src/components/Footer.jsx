import { Footer as SiteFooter } from "@/design-system";

const columns = [
    {
        title: "Explore",
        links: [
            { label: "About", href: "#about" },
            { label: "Projects", href: "#projects" },
            { label: "Experience", href: "#experience" },
        ],
    },
    {
        title: "Work",
        links: [
            { label: "GitHub", href: "https://github.com/rifqiadrianto007" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/rifqiadrianto/" },
        ],
    },
    {
        title: "Elsewhere",
        links: [
            { label: "Instagram", href: "https://www.instagram.com/rifqi_adrianto/" },
            { label: "YouTube", href: "https://www.youtube.com/@rifqi_adrianto1603" },
            { label: "Blog", href: "https://rifqiadrianto.blogspot.com/" },
        ],
    },
];

export const Footer = () => (
    <SiteFooter columns={columns} legal={`\u00a9 ${new Date().getFullYear()} Rifqi Adrianto. All rights reserved.`} />
);
