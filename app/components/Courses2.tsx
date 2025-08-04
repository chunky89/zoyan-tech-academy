export default function Courses() {
  const courses = [
    {
      title: "Full Stack Web Development",
      duration: "12 weeks",
      level: "Beginner to Advanced",
      price: "$1,299",
      description: "Master modern web development with React, Node.js, and databases",
      highlights:["React & Next.js", "Node.js & Express", "MongoDB & PostgreSQL", "Deploy to Cloud"]
    },
    {
      title: "Mobile App Development",
      duration: "10 weeks", 
      level: "Intermediate",
      price: "$1,099",
      description: "Build native and cross-platform mobile applications",
      highlights: ["React Native", "Flutter", "App Store Deployment", "Push Notifications"]
    },
    {
      title: "Data Science & AI",
      duration: "16 weeks",
      level: "Beginner to Advanced", 
      price: "$1,599",
      description: "Learn Python, machine learning, and artificial intelligence",
      highlights: ["Python Programming", "Machine Learning", "Deep Learning", "Data Visualization"]
    }
  ]

  return (
    <section id="courses" className="section">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="section-title">Popular Courses</h2>
          <p className="section-subtitle">
            Choose from our comprehensive range of courses designed by industry experts
          </p>
        </div>
        
        <div className="services-grid">
          {courses.map((course, index) => (
            <div key={index} className="service-card">
              <h3 className="service-title">{course.title}</h3>
              <div style={{marginBottom: '1rem', fontSize: '0.875rem', color: 'var(--text-light)'}}>
                <span>⏱️ {course.duration}</span> • <span>📊 {course.level}</span>
              </div>
              <p className="service-description">{course.description}</p>
              <ul className="service-features">
                {course.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem'}}>
                <div style={{fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-color)'}}>
                  {course.price}
                </div>
                <button className="service-btn">Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
