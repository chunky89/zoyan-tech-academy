export default function Services() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Full-stack web development training covering modern frameworks and technologies",
      features: ["React & Next.js", "Node.js & Express", "Database Design", "API Development"]
    },
    {
      icon: "📱",
      title: "Mobile Development", 
      description: "Native and cross-platform mobile app development for iOS and Android",
      features: ["React Native", "Flutter", "iOS Development", "Android Development"]
    },
    {
      icon: "🤖",
      title: "AI & Machine Learning",
      description: "Cutting-edge AI and ML courses for the future of technology",
      features: ["Python for AI", "Deep Learning", "Data Science", "Neural Networks"]
    },
    {
      icon: "☁️",
      title: "Cloud Computing",
      description: "Master cloud platforms and DevOps practices for scalable applications",
      features: ["AWS", "Azure", "Docker", "Kubernetes"]
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Design thinking and user experience principles for digital products",
      features: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"]
    },
    {
      icon: "🔒",
      title: "Cybersecurity",
      description: "Comprehensive security training to protect digital assets",
      features: ["Ethical Hacking", "Network Security", "Risk Assessment", "Security Auditing"]
    }
  ]

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header text-center mb-8">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive training programs designed to meet industry demands
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="service-btn">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
