export default function Footer() {
  return (
    <footer style={{background: 'var(--text-dark)', color: 'var(--white)', padding: '4rem 0 2rem'}}>
      <div className="container">
        <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem'}}>
          <div>
            <h3 style={{fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem'}}>
              Zoyan Tech Academy
            </h3>
            <p style={{color: '#94a3b8', marginBottom: '2rem', lineHeight: '1.6'}}>
              Empowering the next generation of tech professionals through 
              innovative training programs and hands-on learning experiences.
            </p>
            <div style={{display: 'flex', gap: '1rem'}}>
              <div style={{width: '40px', height: '40px', background: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>📘</div>
              <div style={{width: '40px', height: '40px', background: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>🐦</div>
              <div style={{width: '40px', height: '40px', background: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>💼</div>
            </div>
          </div>
          
          <div>
            <h4 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem'}}>Quick Links</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
              <a href="#home" style={{color: '#94a3b8'}}>Home</a>
              <a href="#about" style={{color: '#94a3b8'}}>About</a>
              <a href="#services" style={{color: '#94a3b8'}}>Services</a>
              <a href="#courses" style={{color: '#94a3b8'}}>Courses</a>
            </div>
          </div>
          
          <div>
            <h4 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem'}}>Courses</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
              <a href="#" style={{color: '#94a3b8'}}>Web Development</a>
              <a href="#" style={{color: '#94a3b8'}}>Mobile Development</a>
              <a href="#" style={{color: '#94a3b8'}}>Data Science</a>
              <a href="#" style={{color: '#94a3b8'}}>Cloud Computing</a>
            </div>
          </div>
          
          <div>
            <h4 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem'}}>Contact</h4>
            <div style={{color: '#94a3b8'}}>
              <p>📍 123 Tech Street</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ info@zoyantechacademy.com</p>
            </div>
          </div>
        </div>
        
        <div style={{borderTop: '1px solid #374151', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <p style={{color: '#94a3b8'}}>© 2025 Zoyan Tech Academy. All rights reserved.</p>
          <div style={{display: 'flex', gap: '2rem'}}>
            <a href="#" style={{color: '#94a3b8', fontSize: '0.875rem'}}>Privacy Policy</a>
            <a href="#" style={{color: '#94a3b8', fontSize: '0.875rem'}}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
