import React from 'react';
import { MapPin, Clock, Phone, ArrowRight, Calculator, Sigma, GraduationCap, BookOpen, MessageCircle } from 'lucide-react';

function App() {
  const whatsappUrl = "https://wa.me/96597322005";

  const services = [
    {
      title: "High School Math",
      icon: <Calculator />,
      desc: "Comprehensive support for all high school levels."
    },
    {
      title: "Calculus & Algebra",
      icon: <Sigma />,
      desc: "Master complex concepts with simplified explanations."
    },
    {
      title: "IGCSE / SAT Prep",
      icon: <GraduationCap />,
      desc: "Targeted practice to maximize your exam scores."
    },
    {
      title: "University Statistics",
      icon: <BookOpen />,
      desc: "Expert guidance for college-level statistics courses."
    }
  ];

  return (
    <>
      <div className="background-mesh" />
      
      <div className="container">
        {/* Hero Section */}
        <section className="section">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '8px 16px', 
              borderRadius: '100px', 
              background: 'rgba(255,255,255,0.1)', 
              border: '1px solid rgba(255,255,255,0.1)',
              marginBottom: '24px',
              fontSize: '0.9rem',
              color: '#a78bfa'
            }}>
              <span style={{ position: 'relative', display: 'flex', height: '8px', width: '8px' }}>
                <span style={{ animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite', position: 'absolute', display: 'inline-flex', height: '100%', width: '100%', borderRadius: '50%', background: '#a78bfa', opacity: 0.75 }}></span>
                <span style={{ position: 'relative', display: 'inline-flex', borderRadius: '50%', height: '8px', width: '8px', background: '#a78bfa' }}></span>
              </span>
              Accepting New Students
            </div>
            
            <h1>
              Unlock Your <br />
              <span className="text-gradient">Full Potential</span>
            </h1>
            
            <p style={{ marginBottom: '40px', fontSize: '1.25rem' }}>
              Professional Private Math Tutoring in Kuwait. <br />
              <span style={{ opacity: 0.8 }}>مدرس خاص للرياضيات</span>
            </p>
            
            <a href={whatsappUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Book Session via WhatsApp
            </a>
          </div>
        </section>

        {/* Services Grid */}
        <section style={{ paddingBottom: '120px' }}>
          <h2 className="text-gradient">Expert Tutoring Services</h2>
          <div className="grid grid-cols-1 grid-cols-2">
            {services.map((service, index) => (
              <div key={index} className="glass glass-card">
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'rgba(255,255,255,0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  marginBottom: '20px',
                  color: '#60a5fa'
                }}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Info Bar */}
      <div className="info-bar-container">
        <div className="glass info-bar">
          <div className="info-item">
            <MapPin />
            <span>102 St, Kuwait</span>
          </div>
          <div className="info-item">
            <Clock />
            <span>Open 24 Hours</span>
          </div>
          <a href={whatsappUrl} className="info-item" style={{ textDecoration: 'none', color: 'white' }}>
            <Phone />
            <span>+965 9732 2005</span>
          </a>
        </div>
      </div>
      
      <style>{`
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}

export default App;
