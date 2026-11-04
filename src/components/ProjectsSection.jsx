import { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Enterprises Point of Sale (POS) System",
        description: "Inventory and employee management system for regional public hospitals.",
        image: "/projects/POSBawang.webp",
        tags: ["Laravel", "REST API", "Hardware Integration"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/UI_System_POS_Bawang",
    },
    {
        id: 2,
        title: "Personal Portfolio Website",
        description: "A personal portfolio website to showcase client's skills and projects.",
        image: "/projects/PersonalWeb.webp",
        tags: ["NextJS", "TailwindCSS", "Framer Motion"],
        demoUrl: "https://www.fahrosinurarif.web.id/",
        githubUrl: "https://github.com/rifqiadrianto007/FahrosiNurArif",
    },
    {
        id: 3,
        title: "SIMBA",
        description: "Inventory and employee management system for regional public hospitals.",
        image: "/projects/SIMBA.webp",
        tags: ["Laravel", "REST API", "ReactJS"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/Inventory-RSBalung-SIMBA",
    },
    {
        id: 4,
        title: "SiCekam",
        description: "AI-based web for detecting the number and health condition of chickens.",
        image: "/projects/SiCekam.webp",
        tags: ["Laravel", "TailwindCSS", "Python"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/SiCeKam",
    },
    {
        id: 5,
        title: "Schedulo",
        description:
            "Campus activity monitoring, scheduling, and information system.",
        image: "/projects/Schedulo.webp",
        tags: ["Laravel", "MySQL", "TailwindCSS"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/Schedulo",
    },
    {
        id: 6,
        title: "SIRECA",
        description:
            "Sistem restorasi citra menggunakan machine learning berbasing GAN.",
        image: "/projects/SIRECA.webp",
        tags: ["Laravel", "Python", "GAN"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/SIRECA_web",
    },
    {
        id: 7,
        title: "SehatIn",
        description:
            "A web-based application that measures BMI, menstruation, medication recommendations, and nearby health facilities.",
        image: "/projects/SehatIn.webp",
        tags: ["C#", "Python"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/Sehat.In",
    },
    {
        id: 8,
        title: "ReFind (Website)",
        description:
            "The ReFind web-based application helps with the process of reporting lost and found items on campus.",
        image: "/projects/ReFindWeb.webp",
        tags: ["HTML", "CSS", "MySQL"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/ReFind",
    },
    {
        id: 9,
        title: "Weather App",
        description:
            "A weather forecasting application that provides real-time weather updates and forecasts.",
        image: "/projects/WeatherApp.webp",
        tags: ["ReactJS", "TailwindCSS", "Open Weather API"],
        demoUrl: "https://kondisee.vercel.app/",
        githubUrl: "https://github.com/rifqiadrianto007/Weather_App",
    },
    {
        id: 10,
        title: "SiBarang",
        description:
            "A warehouse inventory system integrated with goods flow records.",
        image: "/projects/SiBarang.webp",
        tags: ["Laravel", "TailwindCSS"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/SiBarang_Web",
    },
    {
        id: 11,
        title: "ReFind App Mobile",
        description:
            "The ReFind Android mobile apps that helps with the process of reporting lost and found items on campus.",
        image: "/projects/ReFindApp.webp",
        tags: ["React", "Typescript", "Firebase"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/ReFind-App.",
    },
    {
        id: 12,
        title: "Epic Games (Clone)",
        description:
            "A fake website of a game provider company called Epic Games, complete with various catalog and purchase features.",
        image: "/projects/EpicGames.webp",
        tags: ["HTML", "TailwindCSS"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/EpicGames.Clone",
    },
    {
        id: 13,
        title: "BeriTAU",
        description:
            "A news portal that provides a variety of the latest news, complete with filter features by topic and release date.",
        image: "/projects/beriTAU.webp",
        tags: ["Laravel", "Bootstrap"],
        demoUrl: "https://beritauportal.vercel.app/",
        githubUrl: "https://github.com/rifqiadrianto007/beriTAU_portal",
    },
    {
        id: 14,
        title: "Books Author Web",
        description:
            "A library book catalog system integrated with book identification and user borrowing history records.",
        image: "/projects/BooksAuthor.webp",
        tags: ["Laravel", "TailwindCSS", "MySQL"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/BooksAuthor",
    },
    {
        id: 15,
        title: "Queue System",
        description:
            "A queueing system that applies a priority scale based on several aspects, such as members, order type, and order quantity.",
        image: "/projects/HEAP.webp",
        tags: ["Laravel", "Python"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/Sistem-Antrean-HEAP",
    },
    {
        id: 16,
        title: "Memorize Puzzle Game",
        description:
            "A simple puzzle memorization game built using Python's pyGames library.",
        image: "/projects/MemorizeGame.webp",
        tags: ["Laravel", "TailwindCSS", "MySQL"],
        demoUrl: null,
        githubUrl: "https://github.com/rifqiadrianto007/Memoryze-Table-Game",
    },
    {
        id: 17,
        title: "Academic Count System",
        description:
            "A system for recommending and predicting student graduation outcomes based on academic, non-academic, and attendance aspects",
        image: "/projects/academic.webp",
        tags: ["Laravel", "Python", "Matplotlib"],
        demoUrl: null,
        githubUrl: null,
    },
];

export const ProjectsSection = () => {
    const projectsPerPage = 6;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(projects.length / projectsPerPage);
    const visibleProjects = projects.slice(
        (currentPage - 1) * projectsPerPage,
        currentPage * projectsPerPage
    );

    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Featured <span className="text-primary"> Projects </span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    After studying for approximately two years, I have successfully completed several projects as final assignments for some of my courses.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {visibleProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>

                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4">
                                    {project.description}
                                </p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-3">
                                        {project.demoUrl && (
                                            <a
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`View ${project.title} live demo`}
                                                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-foreground/80 hover:text-primary focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors duration-300">
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`View ${project.title} source code on GitHub`}
                                                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-foreground/80 hover:text-primary focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors duration-300">
                                                <Github size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center items-center gap-2 mt-12">
                    <button
                        type="button"
                        aria-label="Previous projects page"
                        onClick={() => setCurrentPage((page) => page - 1)}
                        disabled={currentPage === 1}
                        className="min-h-11 min-w-11 p-2 rounded-md border text-foreground/80 hover:text-primary hover:border-primary transition-colors disabled:opacity-40 disabled:pointer-events-none"
                    >
                        <ArrowLeft size={18} />
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                        (page) => (
                            <button
                                key={page}
                                type="button"
                                aria-label={`Go to projects page ${page}`}
                                aria-current={currentPage === page ? "page" : undefined}
                                onClick={() => setCurrentPage(page)}
                                className={`min-w-11 min-h-11 px-2 rounded-md border text-sm transition-colors ${currentPage === page
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "text-foreground/80 hover:text-primary hover:border-primary"
                                    }`}
                            >
                                {page}
                            </button>
                        )
                    )}

                    <button
                        type="button"
                        aria-label="Next projects page"
                        onClick={() => setCurrentPage((page) => page + 1)}
                        disabled={currentPage === totalPages}
                        className="min-h-11 min-w-11 p-2 rounded-md border text-foreground/80 hover:text-primary hover:border-primary transition-colors disabled:opacity-40 disabled:pointer-events-none"
                    >
                        <ArrowRight size={18} />
                    </button>
                </div>

                <div className="text-center mt-12">
                    <a
                        className="cosmic-button w-fit flex items-center mx-auto gap-2"
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://github.com/rifqiadrianto007">
                        Check My Github <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};