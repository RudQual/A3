import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';

const Contact = () => {
  return (
    <section id="contact" className="section" style={{ background: 'var(--color-light)' }}>
      <div className="container">
        <h2 className="section-title animate-fade-in-up">Join <span>Us</span></h2>
        
        <div className="two-columns">
          <div className="animate-fade-in-up delay-100">
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-dark)' }}>Get in Touch</h3>
            <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1.1rem' }}>
              Have questions about our initiatives or want to volunteer? We'd love to hear from you. Fill out the form and our team will get back to you shortly.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <Mail color="var(--color-primary)" />
                </div>
                <div>
                  <p style={{ fontWeight: '600', color: 'var(--color-dark)', margin: 0 }}>Email Us</p>
                  <p style={{ color: '#64748b', margin: 0 }}>hello@ecofuture.ngo</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <Phone color="var(--color-primary)" />
                </div>
                <div>
                  <p style={{ fontWeight: '600', color: 'var(--color-dark)', margin: 0 }}>Call Us</p>
                  <p style={{ color: '#64748b', margin: 0 }}>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <MapPin color="var(--color-primary)" />
                </div>
                <div>
                  <p style={{ fontWeight: '600', color: 'var(--color-dark)', margin: 0 }}>Our Office</p>
                  <p style={{ color: '#64748b', margin: 0 }}>123 Earth Avenue, Green City</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="animate-fade-in-up delay-200" style={{ background: 'white', padding: '2.5rem', borderRadius: '24px', boxShadow: 'var(--shadow-md)' }}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
