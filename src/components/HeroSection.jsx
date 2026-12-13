import { Button } from "@/design-system";

export const HeroSection = () => (
    <section id="hero" className="hero">
        <h1 className="hero__name">Rifqi Adrianto</h1>
        <p className="hero__lead ds-t-hero-sub">
            Full-stack web developer and informatics student. I build for the web and lead the teams behind it.
        </p>
        <div className="ds-actions">
            <Button size="lg" href="#projects">See my work</Button>
            <Button size="lg" variant="secondary" href="#contact">Get in touch</Button>
        </div>
    </section>
);
