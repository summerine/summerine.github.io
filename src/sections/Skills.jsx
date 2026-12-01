
const skillCategories = [
  {
    number: "01",
    title: "Testing Types",
    color: "#C17A89",
    hoverColor: "#D99AA5",
    tags: [
      "API Testing",
      "End-to-End Testing",
      "Exploratory Testing",
      "Functional Testing",
      "Manual Testing",
      "Regression Testing",
      "Retesting",
      "Smoke Testing",
      "Sanity Testing",
      "User Acceptance Testing (UAT)",
    ],
  },
  {
    number: "02",
    title: "Tools and Platforms",
    color: "#C17A89",
    hoverColor: "#D99AA5",
    tags: [
      "Confluence",
      "Chrome DevTools",
      "Fiddler",
      "Google Docs",
      "Google Sheets",
      "JIRA",
      "Postman",
      "QMetry (Test Management)",
      "Swagger"
    ],
  },
  {
    number: "03",
    title: "Methodologies",
    color: "#C17A89",
    hoverColor: "#D99AA5",
    tags: [
      "Agile",
      "Scrum",
      "Behavior-Driven Development (BDD)", 
      "Software Development Life Cycle (SDLC)", 
      "Software Testing Life Cycle (STLC)"],
  },
  {
    number: "04",
    title: "Documentation",
    color: "#91B8B8",
    hoverColor: "#BEDAD6",
    tags: [
      "Bug Reporting",
      "Test Cases",
      "Test Plans",
      "Test Reports",
      "User Manuals",
      "QA Guidelines",
    ],
  },
  {
    number: "05",
    title: "AI Tools",
    color: "#91B8B8",
    hoverColor: "#BEDAD6",
    tags: ["Claude AI"],
  },
  {
    number: "06",
    title: "Industry Knowledge",
    color: "#91B8B8",
    hoverColor: "#BEDAD6",
    tags: [
      "FinTech (Open Finance)",
      "Gaming Backend Services",
    ],
  },
  {
    number: "07",
    title: "Platform Experience",
    color: "#A88BB9",
    hoverColor: "#C1A9D0",
    tags: ["Web Applications", "Mobile Applications"],
  },
  {
    number: "08",
    title: "Soft Skills",
    color: "#A88BB9",
    hoverColor: "#C1A9D0",
    tags: [
      "Adaptability",
      "Cross-team Collaboration",
      "Client Communication",
      "Knowledge Sharing",
      "Mentorship",
      "Remote Collaboration",
      "Teamwork",
      "Problem Solving"
    ],
  },
  {
    number: "09",
    title: "Languages",
    color: "#A88BB9",
    hoverColor: "#C1A9D0",
    tags: ["Bahasa Indonesia (Indonesian) (Native Proficiency)", "English (Professional Working Proficiency"],
  },
];

function SkillCard({ number, title, color, tags, hoverColor }) {
  return (
    <div className="skill-card" 
      style={{"--skill-accent": color, 
      "--skill-accent-hover": hoverColor }}>
      <div className="skill-card-heading">
        <span
          className="skill-number"
          style={{ color }}
        >
          {number}
        </span>

        <h3>{title}</h3>
      </div>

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
          <p className="section-label">MY SKILLS</p>
          <h2>Skills & Expertise</h2>
          <p>
            A summary of my technical capabilities,
            soft skills, and domain knowledge.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((skill) => (
            <SkillCard
              key={skill.number}
              {...skill}
            />
          ))}
        </div>

        <div className="developing-card">
          <p className="developing-label">
            CURRENTLY DEVELOPING
          </p>

          <h3>Test Automation</h3>

          <div className="skill-tags">
            {["Python", "Playwright", "Pytest", "Github Actions"].map((tag) => (
              <span className="skill-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <p className="developing-description">
            Currently expanding my skills in test automation
            using Playwright with Python, Pytest, and Github Actions.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Skills;
