import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../context/BookingsContext';
import '../App.css';

interface Booking {
    id: number;
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    service: string;
    status: 'confirmed' | 'cancelled' | 'completed';
}

const ViewBookings: React.FC = () => {
    const { bookings, cancelBooking, completeBooking } = useBookings();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    const handleCancel = (id: number) => {
        if (window.confirm('Are you sure you want to cancel this booking?')) {
            cancelBooking(id);
            window.alert('Booking cancelled successfully!');
        }
    };

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'confirmed': return 'status-confirmed';
            case 'completed': return 'status-completed';
            case 'cancelled': return 'status-cancelled';
            default: return 'status-confirmed';
        }
    };

    const getStatusEmoji = (status: string) => {
        switch (status) {
            case 'confirmed': return '✅';
            case 'completed': return '🎉';
            case 'cancelled': return '❌';
            default: return '⏳';
        }
    };

    const totalConfirmed = bookings.filter(b => b.status === 'confirmed').length;
    const totalCompleted = bookings.filter(b => b.status === 'completed').length;

    if (loading) {
        return (
            <div className="view-bookings-page">
                <div className="container">
                    <h1 className="page-title fade-in-up">My Bookings</h1>
                    <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="booking-card loading-skeleton skeleton-card"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="view-bookings-page">
            <div className="container">
                <div className="bookings-header fade-in-up">
                    <h1 className="page-title glow-text">My Bookings</h1>
                    <p className="page-subtitle">Manage your appointments</p>
                    <div className="bookings-stats">
                        <div className="stat-card">
                            <span className="stat-number">{bookings.length}</span>
                            <span className="stat-label">Total</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">{totalConfirmed}</span>
                            <span className="stat-label">Confirmed</span>
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">{totalCompleted}</span>
                            <span className="stat-label">Completed</span>
                        </div>
                    </div>
                </div>

                {bookings.length === 0 ? (
                    <div className="empty-state fade-in-up">
                        <div className="empty-emoji">📅</div>
                        <h2 className="empty-title">No bookings yet</h2>
                        <p>Start scheduling your appointments now!</p>
                        <Link to="/booking" className="cta-button" style={{ marginTop: '2rem', display: 'inline-block' }}>
                            Book Now
                        </Link>
                    </div>
                ) : (
                    <div className="bookings-grid">
                        {bookings.map((booking, index) => (
                            <div key={booking.id} className="booking-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="booking-header-row">
                                    <h3 className="booking-title">{booking.service}</h3>
                                    <div className="booking-date">
                                        {booking.date} {booking.time}
                                    </div>
                                </div>
                                <div className="booking-details-grid">
                                    <div className="detail-item">
                                        <span className="detail-label">Customer</span>
                                        <span className="detail-value">{booking.name}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Phone</span>
                                        <span className="detail-value">{booking.phone || 'N/A'}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Email</span>
                                        <span className="detail-value">{booking.email}</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                                    <span className={`status-badge ${getStatusClass(booking.status)}`}>
                                        {getStatusEmoji(booking.status)} {booking.status.toUpperCase()}
                                    </span>
                                    <>
                                        {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                                            <button
                                                className="cancel-btn"
                                                onClick={() => handleCancel(booking.id)}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                        {booking.status !== 'cancelled' && (
                                            <button
                                                className="complete-btn"
                                                onClick={() => {
                                                    if (window.confirm('Mark this booking as completed?')) {
                                                        completeBooking(booking.id);
                                                    }
                                                }}
                                            >
                                                Complete
                                            </button>
                                        )}
                                    </>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewBookings;

