const skills = [
    { name: "HTML", icon: "html-1.svg" },
    { name: "CSS", icon: "css-3.svg" },
    { name: "JavaScript", icon: "javascript-1.svg" },
    { name: "React", icon: "react.svg" },
    { name: "Bootstrap", icon: "bootstrap.svg" },
    { name: "Laravel", icon: "laravel.svg" },
    { name: "PHP", icon: "php.svg" },
    { name: "PostgreSQL", icon: "postgresql.svg" },
    { name: "Python", icon: "python-5.svg" },
    { name: "Firebase", icon: "firebase.svg" },
];

export const SkillsSection = () => (
    <section id="skills" className="pf-section">
        <div className="pf-wrap">
            <h2 className="ds-t-section" style={{ marginBottom: 64 }}>The tools I reach for.</h2>
            <ul className="skills">
                {skills.map((skill) => (
                    <li key={skill.name} className="ds-t-caption">
                        <img src={`/skills/${skill.icon}`} alt="" width="48" height="48" loading="lazy" />
                        {skill.name}
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
