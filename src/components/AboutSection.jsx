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
                <h2 className="ds-t-section">Hard work yields simple websites.</h2>
                <div className="about__body">
                    <p>
                        Every site I ship is held to a professional standard: it looks right on any device,
                        loads fast, and stays reliable long after launch. Quality isn't a last step. It's how
                        the work gets done from the first commit.
                    </p>
                    <p>
                        I also bring the skills that make a project run smoothly. I listen first, explain
                        decisions in plain language, take ownership when things get hard, and keep learning
                        along the way.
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
