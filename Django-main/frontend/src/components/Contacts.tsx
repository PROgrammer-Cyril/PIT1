import React, { useState } from 'react';
import '../App.css';

const Contacts: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log('Contact form submitted:', formData);
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setSending(false);
    };

    const contactInfo = [
        { icon: '📧', label: 'Email', value: 'support@appointmentbooking.com' },
        { icon: '📞', label: 'Phone', value: '+63 976 163 0790' },
        { icon: '📍', label: 'Address', value: 'Blk 4 Sm Naguit St\n Cagayan de Oro, Misamis Oriental 9000' },
        { icon: '🕒', label: 'Hours', value: 'Mon-Fri: 9AM - 6PM\nSat-Sun: Closed' }
    ];

    return (
        <div className="contacts-page">
            <div className="container">
                <div className="contacts-hero fade-in-up">
                    <h1 className="page-title glow-text">Contact Us</h1>
                    <p className="page-subtitle pulse-animation">Have questions? We'd love to hear from you.</p>
                </div>

                <div className="contacts-grid">
                    <div className="contact-info-grid">
                        {contactInfo.map((item, index) => (
                            <div key={item.label} className="contact-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                                <span className="contact-icon">{item.icon}</span>
                                <strong>{item.label}</strong>
                                <p>{item.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="contact-form-container">
                        {submitted ? (
                            <div className="success-message">
                                <div className="success-checkmark">✅</div>
                                <h3>Message Sent Successfully!</h3>
                                <p>Thank you! We'll get back to you within 24 hours.</p>
                                <button
                                    className="new-message-btn"
                                    onClick={() => setSubmitted(false)}
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <div className="contact-form-glass">
                                <form onSubmit={handleSubmit} className="contact-form">
                                    <h3 className="form-section-title">Get In Touch</h3>

                                    <div className="input-group">
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Your Full Name *"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                        />
                                    </div>

                                    <div className="input-group">
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Your Email *"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                        />
                                    </div>

                                    <div className="input-group">
                                        <textarea
                                            name="message"
                                            placeholder="Tell us about your inquiry..."
                                            rows={5}
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            className="form-textarea"
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="submit-contact-btn"
                                        disabled={sending}
                                    >
                                        {sending ? (
                                            <>
                                                <div className="spinner-border" style={{ width: '20px', height: '20px', marginRight: '0.75rem' }}></div>
                                                Sending...
                                            </>
                                        ) : (
                                            'Send Message'
                                        )}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contacts;

