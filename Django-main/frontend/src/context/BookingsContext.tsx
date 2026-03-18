import React, { createContext, useContext, useState, ReactNode } from 'react';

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

interface BookingsContextType {
    bookings: Booking[];
    addBooking: (bookingData: Omit<Booking, 'id' | 'status'>) => void;
    cancelBooking: (id: number) => void;
    completeBooking: (id: number) => void;
}

const BookingsContext = createContext<BookingsContextType | undefined>(undefined);

export const useBookings = () => {
    const context = useContext(BookingsContext);
    if (context === undefined) {
        throw new Error('useBookings must be used within BookingsProvider');
    }
    return context;
};

export const BookingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [bookings, setBookings] = useState<Booking[]>([
        {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1 (555) 123-4567',
            date: '2024-12-20',
            time: '14:00',
            service: 'General Consultation',
            status: 'confirmed'
        }
    ]);

    const addBooking = (bookingData: Omit<Booking, 'id' | 'status'>) => {
        const newId = Date.now();
        setBookings(prev => [...prev, { ...bookingData, id: newId, status: 'confirmed' }]);
    };

    const cancelBooking = (id: number) => {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
    };

    const completeBooking = (id: number) => {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'completed' } : b));
    };

    return (
        <BookingsContext.Provider value={{ bookings, addBooking, cancelBooking, completeBooking }}>
            {children}
        </BookingsContext.Provider>
    );
};

