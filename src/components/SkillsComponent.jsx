
const technicalSkills = [
  {
    title: "Testing",
    tags: [
      "Manual Testing",
      "Exploratory Testing",
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "End-to-End Testing",
      "UAT",
    ],
  },
  {
    title: "API Testing",
    tags: [
      "REST API Testing",
      "Postman",
      "Swagger",
    ],
  },
  {
    title: "Test Design",
    tags: [
      "Test Case Design",
      "BDD",
      "Edge Case Analysis",
    ],
  },
  {
    title: "Documentation & Reporting",
    tags: [
      "Test Plans",
      "Test Cases",
      "Test Reports",
      "QA Guidelines",
      "User Manuals",
      "Defect Reporting",
    ],
  },
  {
    title: "QA Methodologies",
    tags: [
      "Agile",
      "Scrum",
      "SDLC",
      "STLC",
    ],
  },
  {
    title: "Tools & Platforms",
    tags: [
      "JIRA",
      "Confluence",
      "GitHub Actions",
      "Jenkins",
      "Chrome DevTools",
      "Fiddler",
      "Excel",
      "Google Sheets",
    ],
  },
  {
    title: "Industry Knowledge",
    tags: [
      "FinTech",
      "Open Banking",
      "Gaming Backend Services",
    ],
  },
];

const otherSkills = [
  {
    title: "Soft Skills",
    className: "soft-skills",
    tags: [
      "Communication",
      "Cross-functional Collaboration",
      "Problem-solving",
      "Analytical Thinking",
      "Attention to Detail",
      "Adaptability",
    ],
  },
  {
    title: "Languages",
    className: "languages",
    tags: [
      "Indonesian",
      "English",
    ],
  },
  {
    title: "Currently Developing",
    className: "developing-skills",
    tags: [
      "Python",
      "Playwright",
      "Pytest",
    ],
  },
];

function SkillCard({ title, tags, className = "" }) {
  return (
    <div className={`skill-card ${className}`}>
      <h3 className="skill-card-title">{title}</h3>

      <div className="skill-tags">
        {tags.map((tag) => (
          <span className="skill-tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <div className="section-heading">
          <p className="section-label">WHAT I BRING</p>
          <h2>Skills & Expertise</h2>
        </div>

        <div className="skills-group">
          <h3 className="skills-group-title">
            Technical Skills
          </h3>

          <div className="skills-grid technical-grid">
            {technicalSkills.map((skill) => (
              <SkillCard
                key={skill.title}
                title={skill.title}
                tags={skill.tags}
              />
            ))}
          </div>
        </div>

        <div className="skills-grid other-skills-grid">
          {otherSkills.map((skill) => (
            <SkillCard
              key={skill.title}
              title={skill.title}
              tags={skill.tags}
              className={skill.className}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
