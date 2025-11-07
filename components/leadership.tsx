export default function Leadership() {
  const roles = [
    {
      title: "Team Leader",
      organization: "Smart India Hackathon (SIH)",
      description: "Led a team of 6, driving collaboration and problem-solving for successful project completion.",
      icon: "👥",
    },
    {
      title: "Event Leader",
      organization: "CSaR Group",
      description:
        "Coordinated creative and craft activities for university events, contributing to organizational success.",
      icon: "🎯",
    },
  ]

  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12 flex items-center gap-3">
          <span className="w-12 h-1 bg-accent"></span>
          Leadership
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {roles.map((role, index) => (
            <div key={index} className="p-6 border-t-4 border-accent rounded-lg">
              <div className="text-3xl mb-3">{role.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-1">{role.title}</h3>
              <p className="text-accent font-semibold mb-3">{role.organization}</p>
              <p className="text-muted-foreground">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
