import Link from 'next/link'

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
              <a href="#" style={{display: 'flex', width: '40px', height: '40px', background: 'var(--primary-color)', borderRadius: '8px', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem'}}></a>
              <a href="#" style={{display: 'flex', width: '40px', height: '40px', background: 'var(--primary-color)', borderRadius: '8px', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem'}}></a>
              <a href="#" style={{display: 'flex', width: '40px', height: '40px', background: 'var(--primary-color)', borderRadius: '8px', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem'}}></a>
            </div>
          </div>
          
          <div>
            <h4 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem'}}>Quick Links</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
              <Link href="#home" style={{color: '#94a3b8'}}>Home</Link>
              <Link href="#about" style={{color: '#94a3b8'}}>About Us</Link>
              <Link href="#services" style={{color: '#94a3b8'}}>Services</Link>
              <Link href="#courses" style={{color: '#94a3b8'}}>Courses</Link>
              <Link href="#contact" style={{color: '#94a3b8'}}>Contact</Link>
            </div>
          </div>
          
          <div>
            <h4 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem'}}>Popular Courses</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
              <Link href="#" style={{color: '#94a3b8'}}>Web Development</Link>
              <Link href="#" style={{color: '#94a3b8'}}>Mobile Development</Link>
              <Link href="#" style={{color: '#94a3b8'}}>Data Science</Link>
              <Link href="#" style={{color: '#94a3b8'}}>Cloud Computing</Link>
              <Link href="#" style={{color: '#94a3b8'}}>UI/UX Design</Link>
            </div>
          </div>
          
          <div>
            <h4 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem'}}>Contact Info</h4>
            <div style={{color: '#94a3b8'}}>
              <p style={{marginBottom: '0.5rem'}}> 123 Tech Street, Innovation District</p>
              <p style={{marginBottom: '0.5rem'}}> +1 (555) 123-4567</p>
              <p style={{marginBottom: '0.5rem'}}> info@zoyantechacademy.com</p>
              <p style={{marginBottom: '0.5rem'}}> Mon-Fri: 9AM-6PM</p>
            </div>
          </div>
        </div>
        
        <div style={{borderTop: '1px solid #374151', paddingTop: '2rem'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <p style={{color: '#94a3b8'}}>&copy; 2025 Zoyan Tech Academy. All rights reserved.</p>
            <div style={{display: 'flex', gap: '2rem'}}>
              <Link href="#" style={{color: '#94a3b8', fontSize: '0.875rem'}}>Privacy Policy</Link>
              <Link href="#" style={{color: '#94a3b8', fontSize: '0.875rem'}}>Terms of Service</Link>
              <Link href="#" style={{color: '#94a3b8', fontSize: '0.875rem'}}>Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
