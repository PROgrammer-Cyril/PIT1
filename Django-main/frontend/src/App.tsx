import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingsProvider } from './context/BookingsContext';
import NavBar from './components/NavBar';
import Home from './components/Home';
import Booking from './components/Booking';
import ViewBookings from './components/ViewBookings';
import Settings from './components/Settings';
import Contacts from './components/Contacts';
import About from './components/About';
import './App.css';


function AppContent() {
  return (
    <div className="App">
      <NavBar />
      <main className="main-content" style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/view-bookings" element={<ViewBookings />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <BookingsProvider>
        <AppContent />
      </BookingsProvider>
    </Router>
  );
}


export default App;

