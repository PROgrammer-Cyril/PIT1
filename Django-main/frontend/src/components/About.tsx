import React from 'react';
import '../App.css';

const About: React.FC = () => {
    return (
        <div className="about-page">
            <div className="about-hero fade-in-up">
                <h1 className="page-title glow-text">About Us</h1>
                <p className="page-subtitle">Your trusted partner for seamless appointment scheduling since 2026</p>
            </div>

            <div className="container">
                <div className="about-stats fade-in-up">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">10K+</div>
                            <div className="stat-label">Appointments Booked</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Happy Businesses</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">99.9%</div>
                            <div className="stat-label">Uptime</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Support</div>
                        </div>
                    </div>
                </div>

                <div className="about-content">
                    <section className="about-section fade-in-up">
                        <div className="glass-panel about-mission">
                            <div className="about-text">
                                <h2>Our Mission</h2>
                                <p>
                                    Appointment Booking was founded in 2026 to solve the chaos of traditional scheduling.
                                    We believe booking should be <span className="highlight-text">instant</span>, <span className="highlight-text">secure</span>, and <span className="highlight-text">beautiful</span> - for everyone from solo practitioners to enterprise teams.
                                </p>
                                <p>
                                    Built with cutting-edge React + TypeScript frontend and Django REST backend, our platform delivers <span className="highlight-text">lightning-fast performance</span> with <span className="highlight-text">enterprise-grade reliability</span>.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="team-section fade-in-up">
                        <h2 className="team-title">Meet Our Team</h2>
                        <div className="team-grid">
                            <div className="team-member">
                                <div className="member-avatar">👨‍💼</div>
                                <h4>Cyril Jay Balongoy</h4>
                                <p>Founder & CEO</p>
                            </div>
                            <div className="team-member">
                                <div className="member-avatar">👩‍💻</div>
                                <h4>Cyril Jay Balongoy</h4>
                                <p>Lead Developer</p>
                            </div>
                            <div className="team-member">
                                <div className="member-avatar">👨‍🔧</div>
                                <h4>Cyril Jay Balongoy</h4>
                                <p>DevOps Engineer</p>
                            </div>
                        </div>
                    </section>

                    <section className="values-section fade-in-up">
                        <h2 className="values-title">Our Core Values</h2>
                        <div className="values-grid">
                            <div className="value-item">
                                <div className="value-icon">🎯</div>
                                <h4>Customer Obsessed</h4>
                                <p>Your success is our only metric</p>
                            </div>
                            <div className="value-item">
                                <div className="value-icon">🚀</div>
                                <h4>Move Fast</h4>
                                <p>Ship first, perfect later</p>
                            </div>
                            <div className="value-item">
                                <div className="value-icon">🔒</div>
                                <h4>Zero Trust</h4>
                                <p>Security above all</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default About;

