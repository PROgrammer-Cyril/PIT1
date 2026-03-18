import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import '../App.css';

const NavBar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [logo, setLogo] = useState('');
    const [userName, setUserName] = useState('John Doe');
    const [isEditing, setIsEditing] = useState(false);
    const [tempName, setTempName] = useState('John Doe');
    const [notifications] = useState(3);

    useEffect(() => {
        setLogo('AppointmentPro');
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <>
            {/* Sidebar */}
            <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo">
                        AppointmentPro
                    </div>
                </div>

                <ul className="nav-menu">
                    <li>
                        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active glow' : 'glow-hover'}`} onClick={() => setIsOpen(false)}>
                            <span className="nav-icon animate-icon">🏠</span>
                            <span>Home</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/booking" className={({ isActive }) => `nav-link ${isActive ? 'active glow' : 'glow-hover'}`} onClick={() => setIsOpen(false)}>
                            <span className="nav-icon animate-icon">📅</span>
                            <span>Book Appointment</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/view-bookings" className={({ isActive }) => `nav-link ${isActive ? 'active glow' : 'glow-hover'}`} onClick={() => setIsOpen(false)}>
                            <span className="nav-icon animate-icon">📋</span>
                            <span>My Bookings</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active glow' : 'glow-hover'}`} onClick={() => setIsOpen(false)}>
                            <span className="nav-icon animate-icon">⚙️</span>
                            <span>Settings</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contacts" className={({ isActive }) => `nav-link ${isActive ? 'active glow' : 'glow-hover'}`} onClick={() => setIsOpen(false)}>
                            <span className="nav-icon animate-icon">📞</span>
                            <span>Contact</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active glow' : 'glow-hover'}`} onClick={() => setIsOpen(false)}>
                            <span className="nav-icon animate-icon">ℹ️</span>
                            <span>About</span>
                        </NavLink>
                    </li>
                </ul>

                {/* Editable User */}
                <div className="sidebar-footer">
                    <div className="user-section" onClick={() => !isEditing && setIsEditing(true)}>
                        <div className="user-info">
                            <div className="user-avatar-small">{userName[0].toUpperCase()}</div>
                            <div>
                                {isEditing ? (
                                    <div className="name-edit-container">
                                        <input
                                            type="text"
                                            value={tempName}
                                            onChange={(e) => setTempName(e.target.value)}
                                            onBlur={() => {
                                                setUserName(tempName || 'Anonymous User');
                                                setIsEditing(false);
                                            }}
                                            onKeyDown={(e) => e.key === 'Enter' && (setUserName(tempName || 'Anonymous User'), setIsEditing(false))}
                                            className="name-input"
                                            autoFocus
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <div className="user-name editable-name" title="Click to edit">{userName}</div>
                                        <div className="user-role">Pro User</div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Overlay */}
            {isOpen && <div className="sidebar-overlay" onClick={toggleMenu}></div>}
        </>
    );
};

export default NavBar;
