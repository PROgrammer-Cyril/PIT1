import React, { useState, useEffect } from 'react';
import { useBookings } from '../context/BookingsContext';
import '../App.css';

interface FormData {
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    service: string;
    remarks: string;
}

const Booking: React.FC = () => {
    const { addBooking } = useBookings();
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        service: 'Consultation',
        remarks: ''
    });
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showRemarks, setShowRemarks] = useState(false);
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [selectedService, setSelectedService] = useState('Consultation');

    useEffect(() => {
        setAvailableSlots(['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleServiceChange = (service: string) => {
        setSelectedService(service);
        setFormData({ ...formData, service });
    };

    const toggleRemarks = () => {
        setShowRemarks(!showRemarks);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        await new Promise(resolve => setTimeout(resolve, 2000));

        addBooking(formData);

        setBookingSuccess(true);
        setIsSubmitting(false);

        setTimeout(() => {
            setFormData({ name: '', email: '', phone: '', date: '', time: '', service: selectedService, remarks: '' });
            setBookingSuccess(false);
            setShowRemarks(false);
        }, 3000);
    };

    const services = [
        { id: 'consultation', label: 'General Consultation', price: '₱ 600', duration: '30min' },
        { id: 'followup', label: 'Follow-up', price: '₱ 1000', duration: '20min' },
        { id: 'checkup', label: 'Annual Checkup', price: '₱ 2300', duration: '45min' },
        { id: 'vaccination', label: 'Vaccination', price: '₱ 1500', duration: '15min' }
    ];

    return (
        <div className="booking-page premium-booking">
            <div className="container">
                <div className="booking-header fade-in-up">
                    <h1 className="page-title glow-text">Book Your Appointment</h1>
                    <p className="page-subtitle pulse-animation">Premium booking experience with special notes</p>
                </div>

                <div className="booking-wrapper">
                    {/* Service Selector */}
                    <div className="service-panel glass-panel slide-in-left">
                        <h3 className="panel-title">Select Service</h3>
                        <div className="service-grid">
                            {services.map((service) => (
                                <div
                                    key={service.id}
                                    className={`service-card ${selectedService === service.label ? 'active glow' : ''}`}
                                    onClick={() => handleServiceChange(service.label)}
                                >
                                    <div className="service-emoji">🏥</div>
                                    <h4>{service.label}</h4>
                                    <div className="service-price large">{service.price}</div>
                                    <div className="service-duration">{service.duration}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Booking Form */}
                    <div className="form-panel glass-panel slide-in-right">
                        {bookingSuccess ? (
                            <div className="success-container">
                                <div className="success-checkmark">✅</div>
                                <h2 className="success-title">Booking Confirmed!</h2>
                                <p className="success-message">Check your email. See you at your appointment!</p>
                                <div className="booking-summary">
                                    <div className="summary-item">
                                        <span>{formData.name}</span>
                                        <span>{formData.date} {formData.time}</span>
                                    </div>
                                    <div className="summary-service">{selectedService} • {formData.service}</div>
                                    {formData.remarks && (
                                        <div className="summary-remarks">" {formData.remarks} "</div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="booking-form">
                                <div className="form-section">
                                    <h3 className="form-section-title">Personal Details</h3>
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Full Name *"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSubmitting}
                                            className="form-input"
                                        />
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group">
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="Phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                disabled={isSubmitting}
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Email *"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                disabled={isSubmitting}
                                                className="form-input"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h3 className="form-section-title">Appointment</h3>
                                    <div className="input-row">
                                        <div className="input-group">
                                            <input
                                                type="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleInputChange}
                                                required
                                                disabled={isSubmitting}
                                                min={new Date().toISOString().split('T')[0]}
                                                className="form-input date-input"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <select
                                                name="time"
                                                value={formData.time}
                                                onChange={handleInputChange}
                                                required
                                                disabled={isSubmitting}
                                                className="form-input"
                                            >
                                                <option value="">Select Time</option>
                                                {availableSlots.map(slot => (
                                                    <option key={slot} value={slot}>{slot}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <button
                                        type="button"
                                        className="remarks-toggle"
                                        onClick={toggleRemarks}
                                    >
                                        {showRemarks ? '− Hide Remarks' : '+ Add Remarks'}
                                        <span className="remarks-icon">💬</span>
                                    </button>
                                    {showRemarks && (
                                        <div className="input-group remarks-field">
                                            <textarea
                                                name="remarks"
                                                placeholder="Special notes or requirements (optional)"
                                                value={formData.remarks}
                                                onChange={handleInputChange}
                                                disabled={isSubmitting}
                                                className="form-textarea"
                                                rows={3}
                                            />
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="spinner-border"></div>
                                            Securing Appointment...
                                        </>
                                    ) : (
                                        'Confirm & Book Now'
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;

