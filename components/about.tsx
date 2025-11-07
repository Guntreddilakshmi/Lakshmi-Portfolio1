export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-12 h-1 bg-accent"></span>
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              I'm a B.Tech student specializing in Computer Engineering with hands-on experience in AI and ML through
              internships and academic projects. My passion lies in creating comprehensive web applications and solving
              complex problems through technology.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I excel in full-stack development, combining frontend excellence with robust backend systems. As a team
              leader in various projects, I've demonstrated strong collaboration and problem-solving abilities.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-accent mb-4">Quick Facts</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-accent">→</span>
                <span>
                  <strong>Location:</strong> Vizianagaram, India
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">→</span>
                <span>
                  <strong>CGPA:</strong> 8.79
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">→</span>
                <span>
                  <strong>Education:</strong> B.Tech CSE (2022-2026)
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">→</span>
                <span>
                  <strong>Focus:</strong> Full-stack & AI/ML
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
