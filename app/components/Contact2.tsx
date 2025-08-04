export default function Contact() {
  return (
    <section id="contact" className="services section">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to start your journey? Contact us today to learn more about our courses
          </p>
        </div>
        
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start'}}>
          <div style={{display: 'grid', gap: '2rem'}}>
            <div className="service-card">
              <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>📍</div>
              <h3>Visit Us</h3>
              <p>123 Tech Street<br />Innovation District<br />City, State 12345</p>
            </div>
            
            <div className="service-card">
              <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>📞</div>
              <h3>Call Us</h3>
              <p>+1 (555) 123-4567<br />+1 (555) 987-6543</p>
            </div>
          </div>
          
          <div className="service-card">
            <form>
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>
                  Full Name *
                </label>
                <input 
                  type="text" 
                  required 
                  style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '8px'}}
                />
              </div>

              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>
                  Phone *
                </label>
                <input 
                  type="text" 
                  required 
                  style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '8px'}}
                />
              </div>
              
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>
                  Email Address *
                </label>
                <input 
                  type="email" 
                  required 
                  style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '8px'}}
                />
              </div>
              
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>
                  Message
                </label>
                <textarea 
                  rows={5}
                  style={{width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '8px', resize: 'vertical'}}
                  placeholder="Tell us about your goals..."
                />
              </div>
              
              <button type="submit" className="service-btn" style={{width: '100%', padding: '1rem'}}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
