export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Responsive Design", "DOM Manipulation"],
    },
    {
      title: "Backend & APIs",
      skills: ["RESTful APIs", "Authentication", "Node.js", "Express"],
    },
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "AI/ML Projects", "Algorithm Design"],
    },
    {
      title: "Database & Tools",
      skills: ["SQL", "Git", "GitHub", "Responsive Design"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12 flex items-center gap-3">
          <span className="w-12 h-1 bg-accent"></span>
          Skills & Technologies
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 bg-card rounded-lg border border-border hover:border-accent transition-colors"
            >
              <h3 className="text-xl font-semibold text-accent mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-primary/20 text-accent rounded-full text-sm font-medium">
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
