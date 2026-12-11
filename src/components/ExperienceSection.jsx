import { SectionHeader, Shelf } from "@/design-system";

const experience = [
    {
        title: "Abdidaya Ormawa 2025",
        description: "First place, most innovative student organization, with BEM Fasilkom UNEJ.",
        image: "PPK-Ormawa",
    },
    {
        title: "SIMBA copyright",
        description: "Registered copyright for the SSO and SIMBA inventory system, 2026.",
        image: "HKI-Capstone",
    },
    {
        title: "SIRECA copyright",
        description: "Registered copyright for the GAN-based image restoration website, 2025.",
        image: "HKI-Sireca",
    },
    {
        title: "Friendship 2025",
        description: "Chaired the faculty's academic and non-academic competitions.",
        image: "sertif-FS",
    },
    {
        title: "Student Executive Board 2024/2025",
        description: "Household staff on the Faculty of Computer Science board (BEM).",
        image: "Sertif-BEM",
    },
    {
        title: "HackerRank Problem Solving",
        description: "Passed the Problem Solving (Basic) skill certification, 2026.",
        image: "Problem-Solving-HackerRank",
    },
    {
        title: "Microsoft Office certification",
        description: "Microsoft Word for electronic documents, completed in 2023.",
        image: "Sekolahku",
    },
    {
        title: "Student leadership training",
        description: "Leadership training for student organization members, 2024.",
        image: "LKMM",
    },
    {
        title: "PKM Center 2024",
        description: "Team member in the student creativity program.",
        image: "PKM",
    },
    {
        title: "PKM training",
        description: "Participant in the student creativity program training, 2024.",
        image: "PKMCen",
    },
];

export const ExperienceSection = () => (
    <section id="experience" className="pf-section pf-section--grey">
        <div className="pf-wrap">
            <SectionHeader title="Experience, on the record." />
        </div>
        <Shelf label="Certificates">
            {experience.map((item) => (
                <article className="award" key={item.image}>
                    <div className="award__frame">
                        <img src={`/experience/thumbs/${item.image}.webp`} alt={`Certificate: ${item.title}`} loading="lazy" />
                    </div>
                    <h3 className="ds-t-label">{item.title}</h3>
                    <p className="ds-t-caption">{item.description}</p>
                </article>
            ))}
        </Shelf>
    </section>
);
