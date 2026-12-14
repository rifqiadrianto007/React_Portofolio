import { Button, Badge, SectionHeader, TextLink } from "@/design-system";
import { ProductStage } from "./ProductStage";
import { filmSrc, useHoverFilm } from "@/hooks/use-hover-film";

const GITHUB = "https://github.com/rifqiadrianto007";

const latest = {
    title: "POS Bawang",
    tagline: "Weighs the onions. Prints the receipt. Counts the profit.",
    description:
        "A cashier and finance system for an onion and garlic shop, built with React, TypeScript and a Laravel API.",
    githubUrl: `${GITHUB}/UI_System_POS_Bawang`,
};

// `size` sets the tile width; `crop` is how the screen sits in it.
const highlights = [
    {
        title: "SIMBA",
        badge: "Registered copyright",
        description: "Inventory and employee management for RSD Balung, a regional public hospital.",
        tags: ["Laravel", "REST API", "React"],
        image: "/projects/screens/SIMBA.webp",
        film: "SIMBA",
        dimensions: [665, 493],
        alt: "SIMBA single sign-on page for RSD Balung",
        size: "wide",
        crop: "full",
        githubUrl: `${GITHUB}/Inventory-RSBalung-SIMBA`,
    },
    {
        title: "SIRECA",
        badge: "Registered copyright",
        description: "Restores and smooths images with a GAN-based machine learning model.",
        tags: ["Laravel", "Python", "GAN"],
        image: "/projects/screens/SIRECA.webp",
        film: "SIRECA",
        dimensions: [663, 258],
        alt: "SIRECA upload form with a smoothing slider",
        size: "narrow",
        githubUrl: `${GITHUB}/SIRECA_web`,
    },
    {
        title: "SiCekam",
        badge: "Machine learning",
        description: "Counts chickens and checks their health from a photo.",
        tags: ["Laravel", "Tailwind CSS", "Python"],
        image: "/projects/screens/SiCekam.webp",
        film: "SiCekam",
        dimensions: [664, 266],
        alt: "SiCekam home page for monitoring a chicken farm",
        size: "narrow",
        crop: "bleed", // the source screenshot is cut on the left
        githubUrl: `${GITHUB}/SiCeKam`,
    },
    {
        title: "Personal Portfolio",
        badge: "Client work",
        description: "A portfolio site for an energy engineer's skills and projects.",
        tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
        image: "/projects/screens/PersonalWeb.webp",
        film: "PersonalWeb",
        dimensions: [666, 270],
        alt: "Home page of an energy engineer's portfolio",
        size: "wide",
        crop: "bleed",
        demoUrl: "https://www.fahrosinurarif.web.id/",
        githubUrl: `${GITHUB}/FahrosiNurArif`,
    },
];

const more = [
    {
        title: "Schedulo",
        description: "Campus activity scheduling, monitoring and information.",
        image: "Schedulo",
        tags: ["Laravel", "MySQL", "Tailwind CSS"],
        githubUrl: `${GITHUB}/Schedulo`,
    },
    {
        title: "BeriTAU",
        description: "A news portal with filters for topic and release date.",
        image: "beriTAU",
        tags: ["Laravel", "Bootstrap"],
        demoUrl: "https://beritauportal.vercel.app/",
        githubUrl: `${GITHUB}/beriTAU_portal`,
    },
    {
        title: "Weather App",
        description: "Real-time weather updates and forecasts.",
        image: "WeatherApp",
        tags: ["React", "Tailwind CSS", "OpenWeather API"],
        demoUrl: "https://kondisee.vercel.app/",
        githubUrl: `${GITHUB}/Weather_App`,
    },
    {
        title: "SehatIn",
        description: "BMI, menstruation tracking, medication advice and nearby health facilities.",
        image: "SehatIn",
        tags: ["C#", "Python"],
        githubUrl: `${GITHUB}/Sehat.In`,
    },
    {
        title: "ReFind App",
        description: "An Android app for reporting lost and found items on campus.",
        image: "ReFindApp",
        tags: ["React", "TypeScript", "Firebase"],
        githubUrl: `${GITHUB}/ReFind-App.`,
    },
    {
        title: "ReFind Website",
        description: "The web version of campus lost and found.",
        image: "ReFindWeb",
        tags: ["HTML", "CSS", "MySQL"],
        githubUrl: `${GITHUB}/ReFind`,
    },
    {
        title: "SiBarang",
        description: "Warehouse inventory with a record of goods in and out.",
        image: "SiBarang",
        tags: ["Laravel", "Tailwind CSS"],
        githubUrl: `${GITHUB}/SiBarang_Web`,
    },
    {
        title: "Books Author",
        description: "A library catalog with borrowing history.",
        image: "BooksAuthor",
        tags: ["Laravel", "Tailwind CSS", "MySQL"],
        githubUrl: `${GITHUB}/BooksAuthor`,
    },
    {
        title: "Epic Games Clone",
        description: "A practice rebuild of the store, with catalog and checkout.",
        image: "EpicGames",
        tags: ["HTML", "Tailwind CSS"],
        githubUrl: `${GITHUB}/EpicGames.Clone`,
    },
    {
        title: "Queue System",
        description: "Orders a café queue by membership, order type and size.",
        image: "HEAP",
        tags: ["Laravel", "Python"],
        githubUrl: `${GITHUB}/Sistem-Antrean-HEAP`,
    },
    {
        title: "Memorize Puzzle",
        description: "A memory matching game.",
        image: "MemorizeGame",
        tags: ["Python", "Pygame"],
        githubUrl: `${GITHUB}/Memoryze-Table-Game`,
    },
    {
        title: "Academic Predictor",
        description: "Predicts graduation from grades, activities and attendance.",
        image: "academic",
        tags: ["Laravel", "Python", "Matplotlib"],
    },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

const ProjectLinks = ({ title, demoUrl, githubUrl }) => (
    <>
        {demoUrl && <TextLink href={demoUrl} aria-label={`Visit the ${title} site`} {...external}>Visit site</TextLink>}
        {githubUrl && <TextLink href={githubUrl} aria-label={`View ${title} code on GitHub`} {...external}>View code</TextLink>}
    </>
);

// The film fills the card once the visitor points at the mockup, and fades away when they leave the card.
const Highlight = ({ project }) => {
    const film = useHoverFilm();
    return (
        <article
            className={`highlight highlight--${project.size} highlight--${project.crop ?? "top"}`}
            data-playing={film.playing || undefined}
            onMouseLeave={film.stop}>
            <div className="highlight__copy">
                <Badge>{project.badge}</Badge>
                <h3 className="ds-t-title">{project.title}</h3>
                <p>{project.description}</p>
                <p className="ds-t-caption pf-muted">{project.tags.join(", ")}</p>
                <div className="ds-actions"><ProjectLinks {...project} /></div>
            </div>
            <div className="highlight__device" onMouseEnter={film.play}>
                <img src={project.image} alt={project.alt} width={project.dimensions[0]} height={project.dimensions[1]} loading="lazy" />
            </div>
            <video className="card-film" src={filmSrc(project.film)} {...film.videoProps} />
        </article>
    );
};

export const ProjectsSection = () => (
    <section id="projects">
        <div className="launch">
            <div className="ds-tile__copy">
                <h2 className="ds-t-lead pf-muted">Latest project</h2>
                <h3 className="ds-t-hero">{latest.title}</h3>
                <p className="ds-t-hero-sub">{latest.tagline}</p>
                <p className="pf-muted" style={{ maxWidth: "34em", marginTop: 8 }}>{latest.description}</p>
                <div className="ds-actions">
                    <Button size="lg" href={latest.githubUrl} {...external}>View code</Button>
                </div>
            </div>
            <ProductStage />
        </div>

        <div className="pf-section pf-wrap">
            <SectionHeader title="More work worth seeing." />
            <div className="highlights">
                {highlights.map((project) => <Highlight key={project.title} project={project} />)}
            </div>
        </div>

        <div className="pf-wrap" style={{ paddingBottom: 130 }}>
            <SectionHeader
                title="And the rest."
                second="Coursework, experiments and practice."
                action={<TextLink href={GITHUB} {...external}>All code on GitHub</TextLink>}
            />
            <ul className="more">
                {more.map((project) => (
                    <li key={project.title}>
                        <img src={`/projects/thumbs/${project.image}.webp`} alt="" width="112" height="84" loading="lazy" />
                        <div>
                            <h3 className="ds-t-label">{project.title}</h3>
                            <p className="ds-t-caption">{project.description} {project.tags.join(", ")}.</p>
                            <div className="ds-actions ds-t-caption"><ProjectLinks {...project} /></div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
