import { Button } from "@/design-system";

const strengths = [
    { title: "Web development", text: "Responsive, efficient websites built with modern frameworks." },
    { title: "Project management", text: "Team projects led from first idea to finish, using agile methods." },
    { title: "Machine learning", text: "Models trained and tested to power AI-based websites." },
];

export const AboutSection = () => (
    <section id="about" className="pf-section pf-section--grey">
        <div className="pf-wrap about">
            <div>
                <h2 className="ds-t-section">Two years of shipping for the web.</h2>
                <div className="about__body">
                    <p>
                        I specialize in responsive, efficient web applications that hold up across
                        different needs and modern technologies.
                    </p>
                    <p>
                        I like leading a team to a simple answer for a complex problem, and I keep
                        learning new tools and techniques along the way.
                    </p>
                </div>
                <div className="ds-actions">
                    <Button
                        size="lg"
                        href="https://drive.google.com/drive/folders/1GngMZy_JQKB-N6-l0eq7mrTDBKrwpqDc?usp=sharing" // linked to gdrive
                        target="_blank"
                        rel="noopener noreferrer">
                        Download CV
                    </Button>
                    <Button
                        size="lg"
                        variant="secondary"
                        href="https://www.linkedin.com/in/rifqiadrianto/"
                        target="_blank"
                        rel="noopener noreferrer">
                        LinkedIn
                    </Button>
                </div>
            </div>

            <dl>
                {strengths.map((item) => (
                    <div key={item.title}>
                        <dt className="ds-t-title-sm">{item.title}</dt>
                        <dd>{item.text}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);
