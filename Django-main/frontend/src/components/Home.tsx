import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Home: React.FC = () => {
    const handleFeatureClick = (feature: string) => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        alert(`Feature: ${feature} - Premium functionality live!`);
    };

    const features = [
        {
            icon: '📅',
            title: 'Smart Scheduling',
            desc: 'AI-powered calendar with drag & drop, recurring bookings, and conflict detection.',
            gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
        },
        {
            icon: '🔒',
            title: 'Bank-Grade Security',
            desc: 'End-to-end encryption, GDPR compliant, SOC 2 certified. Your data, our vault.',
            gradient: 'linear-gradient(135deg, #10b981, #059669)'
        },
        {
            icon: '⚡',
            title: 'Lightning Fast',
            desc: 'Sub-100ms response times. Instant confirmations via email/SMS/calendar sync.',
            gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
        },
        {
            icon: '📱',
            title: 'Mobile Perfection',
            desc: 'Native PWA experience. Works offline, push notifications, biometric auth.',
            gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
        }
    ];

    return (
        <main className="home-page">
            {/* Hero */}
            <section className="hero-section">
                <div className="hero-bg"></div>
                <div className="hero-content">
                    <div className="hero-badge">Trusted by 10K+ Businesses</div>
                    <h1 className="hero-title">
                        Premium Appointment
                        <span className="gradient-text">Booking</span>
                    </h1>
                    <p className="hero-subtitle">
                        The world's most beautiful scheduling platform.
                        Enterprise-grade power meets pixel-perfect design.
                    </p>
                    <div className="hero-cta">
                        <Link to="/booking" className="cta-primary">
                            Book Now - Free Trial
                        </Link>
                        <button className="cta-secondary" onClick={() => handleFeatureClick('Demo')}>
                            Watch Demo <span>▶</span>
                        </button>
                    </div>
                    <div className="hero-stats">
                        <span>99.9% Uptime</span>
                        <span>24/7 Support</span>
                        <span>Zero Setup</span>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header fade-in-up">
                        <h2 className="section-title gradient-text-lg">Why Businesses Choose Us</h2>
                        <p className="section-subtitle">Powerful features built for growth</p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="feature-card glass-card fade-in-up"
                                style={{ '--card-delay': `${index * 0.1}s`, '--gradient': feature.gradient } as React.CSSProperties}
                                onClick={() => handleFeatureClick(feature.title)}
                            >
                                <div className="feature-icon" style={{ backgroundImage: `--gradient` }}>
                                    {feature.icon}
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;

