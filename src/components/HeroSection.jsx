import { Button } from "@/design-system";

export const HeroSection = () => (
    <section id="hero" className="hero">
        <h1 className="hero__name">Rifqi Adrianto</h1>
        <p className="hero__lead ds-t-hero-sub">
            Full-stack developer who turns real business problems into fast, dependable web apps, with machine learning where it adds value.
        </p>
        <div className="ds-actions">
            <Button size="lg" href="#projects">See my work</Button>
            <Button size="lg" href="#contact">Get in touch</Button>
        </div>
    </section>
);
