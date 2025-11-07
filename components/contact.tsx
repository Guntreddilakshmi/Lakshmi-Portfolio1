export default function Contact() {
  const contactLinks = [
    {
      label: "Email",
      value: "lakshmiguntreddi19@gmail.com",
      href: "mailto:lakshmiguntreddi19@gmail.com",
      icon: "✉️",
    },
    {
      label: "Phone",
      value: "+91 9392462506",
      href: "tel:+919392462506",
      icon: "📱",
    },
    {
      label: "LinkedIn",
      value: "Guntreddi Lakshmi",
      href: "https://www.linkedin.com/in/guntreddi-lakshmi",
      icon: "💼",
    },
    {
      label: "GitHub",
      value: "GuntrediLakshmi",
      href: "https://github.com/Guntredilakshmi",
      icon: "💻",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-foreground mb-8 flex items-center justify-center gap-3">
          <span className="w-12 h-1 bg-accent"></span>
          Get In Touch
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {contactLinks.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="p-6 bg-card rounded-lg border border-border hover:border-accent transition-all hover:shadow-lg hover:shadow-accent/20"
            >
              <div className="text-3xl mb-3">{contact.icon}</div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{contact.label}</h3>
              <p className="text-accent font-medium">{contact.value}</p>
            </a>
          ))}
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">© 2025 Guntreddi Lakshmi. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
