import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Welcome to <span>Zoyan Tech Academy</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Empowering the next generation of tech professionals through 
              innovative training programs and hands-on learning experiences.
            </p>
            <div className={styles.heroButtons}>
              <a href="#courses" className="btn btn-primary">
                Explore Courses
              </a>
              <a href="#about" className="btn btn-secondary">
                Learn More
              </a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.imagePlaceholder}>
              <span>🎓</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
