export default function Courses() {
  const courses = [
    {
      title: "Full Stack Web Development",
      duration: "12 weeks",
      level: "Beginner to Advanced",
      price: "$1,299",
      description: "Master modern web development with React, Node.js, and databases",
      highlights: ["React & Next.js", "Node.js & Express", "MongoDB & PostgreSQL", "Deploy to Cloud"]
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
    },
    {
      title: "Cloud Computing & DevOps",
      duration: "8 weeks",
      level: "Intermediate",
      price: "$899",
      description: "Master cloud platforms and DevOps practices",
      highlights: ["AWS/Azure", "Docker & Kubernetes", "CI/CD Pipelines", "Infrastructure as Code"]
    },
    {
      title: "UI/UX Design Masterclass",
      duration: "6 weeks",
      level: "Beginner",
      price: "$699",
      description: "Design beautiful and functional user interfaces",
      highlights: ["Design Principles", "Figma", "User Research", "Prototyping"]
    },
    {
      title: "Cybersecurity Fundamentals",
      duration: "14 weeks",
      level: "Beginner to Intermediate",
      price: "$1,399",
      description: "Learn to protect systems and networks from cyber threats",
      highlights: ["Ethical Hacking", "Network Security", "Risk Assessment", "Security Auditing"]
    }
  ]

  return (
    <section id="courses" className="courses section">
      <div className="container">
        <div className="section-header text-center mb-8">
          <h2 className="section-title">Popular Courses</h2>
          <p className="section-subtitle">
            Choose from our comprehensive range of courses designed by industry experts
          </p>
        </div>
        
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div key={index} className="course-card">
              <div className="course-header">
                <h3 className="course-title">{course.title}</h3>
                <div className="course-meta">
                  <span className="duration">⏱️ {course.duration}</span>
                  <span className="level">📊 {course.level}</span>
                </div>
              </div>
              
              <p className="course-description">{course.description}</p>
              
              <div className="course-highlights">
                <h4>What you'll learn:</h4>
                <ul>
                  {course.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
              
              <div className="course-footer">
                <div className="price">{course.price}</div>
                <button className="enroll-btn">Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .courses {
          background: var(--white);
        }
        
        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text-dark);
          margin-bottom: 1rem;
        }
        
        .section-subtitle {
          font-size: 1.125rem;
          color: var(--text-light);
          max-width: 600px;
          margin: 0 auto;
        }
        
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: 2rem;
        }
        
        .course-card {
          background: var(--white);
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 2rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .course-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 40px rgba(0,0,0,0.12);
        }
        
        .course-header {
          margin-bottom: 1.5rem;
        }
        
        .course-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-dark);
          margin-bottom: 1rem;
        }
        
        .course-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.875rem;
          color: var(--text-light);
        }
        
        .course-description {
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        
        .course-highlights h4 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-dark);
          margin-bottom: 0.5rem;
        }
        
        .course-highlights ul {
          list-style: none;
          margin-bottom: 2rem;
        }
        
        .course-highlights li {
          color: var(--text-light);
          padding: 0.25rem 0;
          position: relative;
          padding-left: 1.5rem;
        }
        
        .course-highlights li:before {
          content: "✓";
          position: absolute;
          left: 0;
          color: var(--primary-color);
          font-weight: bold;
        }
        
        .course-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #e2e8f0;
          padding-top: 1.5rem;
        }
        
        .price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }
        
        .enroll-btn {
          background: var(--primary-color);
          color: var(--white);
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        
        .enroll-btn:hover {
          background: #1d4ed8;
        }
        
        @media (max-width: 768px) {
          .courses-grid {
            grid-template-columns: 1fr;
          }
          
          .section-title {
            font-size: 2rem;
          }
          
          .course-footer {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </section>
  )
}
