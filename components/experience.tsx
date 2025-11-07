export default function Experience() {
  const experiences = [
    {
      title: "Frontend Developer",
      company: "SkillCraft Technology",
      type: "Remote",
      period: "Aug 2025 – Sep 2025",
      description:
        "Developed and deployed responsive web applications with HTML, CSS, JavaScript, and React.js. Improved UI/UX design with navigation bars, hover effects, and reusable components. Collaborated in Agile environment ensuring timely delivery.",
      skills: ["React", "HTML/CSS", "JavaScript", "Responsive Design"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12 flex items-center gap-3">
          <span className="w-12 h-1 bg-accent"></span>
          Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="p-6 border-l-4 border-accent">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                  <p className="text-accent font-semibold">{exp.company}</p>
                </div>
                <span className="text-muted-foreground text-sm">{exp.period}</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{exp.type}</p>
              <p className="text-muted-foreground mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span key={skill} className="text-xs px-2 py-1 bg-primary/20 text-accent rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
