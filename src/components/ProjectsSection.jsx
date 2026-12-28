import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, Badge, SectionHeader, TextLink } from "@/design-system";
import { ProductStage } from "./ProductStage";
import { PromoFilm } from "./PromoFilm";
import { filmSrc, useHoverFilm } from "@/hooks/use-hover-film";

const GITHUB = "https://github.com/rifqiadrianto007";

const latest = {
    title: "POS Bawang",
    tagline: "Weighs the onions. Prints the receipt. Counts the profit.",
    description:
        "A cashier and finance system for an onion and garlic shop, built with React, TypeScript and a Laravel API.",
    githubUrl: `${GITHUB}/UI_System_POS_Bawang`,
    film: "POSBawang",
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
        title: "Gudang Jersey",
        badge: "E-catalog",
        description: "A sportswear catalog that turns your color and size into a ready-to-send WhatsApp message.",
        tags: ["React", "TypeScript", "Tailwind CSS"],
        image: "/projects/e-catalog.webp",
        film: "e-catalog",
        dimensions: [1920, 1080],
        alt: "Gudang Jersey product page with color options and a WhatsApp button",
        size: "narrow",
        githubUrl: `${GITHUB}/sports_e-catalog`,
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

// Only the mockup shows, so `alt` carries the name. `shape` crops it: tall for phone mockups,
// square or wide for desktop ones. `focus` keeps the devices in frame when cropped.
const more = [
    { title: "Schedulo", alt: "campus activity scheduling", image: "Schedulo", shape: "square", focus: "78%" },
    { title: "BeriTAU", alt: "news portal", image: "beriTAU", shape: "wide" },
    { title: "SIRECA", alt: "GAN-based image restoration", image: "SIRECA", shape: "square", focus: "97%" },
    { title: "Weather App", alt: "real-time weather forecasts", image: "WeatherApp", shape: "tall", focus: "62%" },
    { title: "SehatIn", alt: "health tracking and nearby facilities", image: "SehatIn", shape: "square", focus: "80%" },
    { title: "ReFind App", alt: "campus lost and found on Android", image: "ReFindApp", shape: "tall", focus: "76%" },
    { title: "ReFind Website", alt: "campus lost and found on the web", image: "ReFindWeb", shape: "wide" },
    { title: "SiBarang", alt: "warehouse inventory", image: "SiBarang", shape: "square", focus: "76%" },
    { title: "Books Author", alt: "library catalog", image: "BooksAuthor", shape: "wide" },
    { title: "Epic Games Clone", alt: "store practice rebuild", image: "EpicGames", shape: "tall", focus: "78%" },
    { title: "Queue System", alt: "café queue ordering", image: "HEAP", shape: "wide" },
    { title: "Memorize Puzzle", alt: "memory matching game", image: "MemorizeGame", shape: "square", focus: "74%" },
    { title: "Academic Predictor", alt: "graduation prediction", image: "academic", shape: "wide" },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

const ProjectLinks = ({ title, demoUrl, githubUrl }) => (
    <>
        {demoUrl && <TextLink href={demoUrl} aria-label={`Visit the ${title} site`} {...external}>Visit site</TextLink>}
        {githubUrl && <TextLink href={githubUrl} aria-label={`View ${title} code on GitHub`} {...external}>View code</TextLink>}
    </>
);

const SLIDES = ["Interactive model", "Promo film"];

const LatestShowcase = () => {
    const [slide, setSlide] = useState(0);
    const go = (step) => setSlide((slide + step + SLIDES.length) % SLIDES.length);
    const at = (step) => SLIDES[(slide + step + SLIDES.length) % SLIDES.length].toLowerCase();

    return (
        <div className="showcase">
            <div className="showcase__slides">
                <div className="showcase__slide" inert={slide !== 0}><ProductStage /></div>
                <div className="showcase__slide" inert={slide !== 1}>
                    <PromoFilm
                        src={filmSrc(latest.film)}
                        poster={`/projects/${latest.film}.webp`}
                        label={`${latest.title} promo film`}
                        active={slide === 1}
                    />
                </div>
            </div>
            <button type="button" className="showcase__arrow showcase__arrow--prev" aria-label={`Show ${at(-1)}`} onClick={() => go(-1)}>
                <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className="showcase__arrow showcase__arrow--next" aria-label={`Show ${at(1)}`} onClick={() => go(1)}>
                <ChevronRight aria-hidden="true" />
            </button>
            <p className="ds-hidden" aria-live="polite">{SLIDES[slide]}</p>
        </div>
    );
};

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

const Mockup = ({ project }) => {
    const film = useHoverFilm();
    return (
        <li
            className={`mockup mockup--${project.shape}`}
            style={project.focus && { "--focus": project.focus }}
            data-playing={film.playing || undefined}
            onMouseEnter={film.play}
            onMouseLeave={film.stop}>
            <img src={`/projects/${project.image}.webp`} alt={`${project.title}: ${project.alt}`} width="1920" height="1080" loading="lazy" />
            <video className="card-film" src={filmSrc(project.image)} {...film.videoProps} />
        </li>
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
            <LatestShowcase />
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
            <ul className="mockups">
                {more.map((project) => <Mockup key={project.title} project={project} />)}
            </ul>
        </div>
    </section>
);
