export default function Projects() {
  const projects = [
    {
      title: "Placement Dashboard",
      description: "Full-stack web application to streamline university training and placement processes.",
      highlights: [
        "Built with Django/Flask (backend), React/Angular (frontend)",
        "RESTful APIs, secure authentication, notification systems",
        "Student profiles, job postings, placement metrics tracking",
      ],
      technologies: ["Django", "Flask", "React", "Angular", "RESTful APIs", "SQL"],
    },
    {
      title: "Personal Portfolio Website",
      description: "Responsive portfolio website showcasing skills, projects, and achievements.",
      highlights: [
        "Interactive UI with smooth animations",
        "Optimized performance and responsive design",
        "Modern web technologies and best practices",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React"],
    },
  ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12 flex items-center gap-3">
          <span className="w-12 h-1 bg-accent"></span>
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-lg border border-border hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20"
            >
              <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
              <p className="text-muted-foreground mb-4">{project.description}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-accent mb-2">Highlights:</h4>
                <ul className="space-y-1">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span>•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-primary/20 text-accent rounded-full text-xs font-medium">
                    {tech}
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
