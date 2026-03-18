import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Settings: React.FC = () => {
    const [settings, setSettings] = useState({
        darkMode: false,
        notifications: true,
        autoConfirm: false,
        theme: 'blue',
        language: 'en',
        showProfile: false,
        profile: {
            name: '',
            email: ''
        }
    });
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const savedSettings = localStorage.getItem('appSettings');
        if (savedSettings) {
            const parsed = JSON.parse(savedSettings);
            setSettings(prev => ({ ...prev, ...parsed }));

            // Apply theme
            document.documentElement.style.setProperty('--accent-primary', getThemeColor(parsed.theme || 'blue'));
        }
    }, []);

    const getThemeColor = (theme: string) => {
        const colors = {
            blue: '#3b82f6',
            purple: '#8b5cf6',
            green: '#10b981',
            orange: '#f59e0b'
        };
        return colors[theme as keyof typeof colors] || '#3b82f6';
    };

    const handleToggle = (name: string) => {
        setSettings(prev => ({
            ...prev,
            [name]: !prev[name as keyof typeof settings]
        }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const target = e.target as HTMLInputElement;
        const { name, value, type } = target;
        const checked = (target as HTMLInputElement).checked;

        if (name.startsWith('profile.')) {
            const field = name.split('.')[1];
            setSettings(prev => ({
                ...prev,
                profile: {
                    ...prev.profile,
                    [field]: value
                }
            }));
        } else {
            setSettings(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    const handleSave = async () => {
        setSaving(true);
        localStorage.setItem('appSettings', JSON.stringify(settings));

        // Apply changes
        if (settings.darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        document.documentElement.style.setProperty('--accent-primary', getThemeColor(settings.theme));

        setSaved(true);
        setTimeout(() => {
            setSaved(false);
            setSaving(false);
        }, 2000);
    };

    const handleReset = () => {
        const defaults = {
            darkMode: false,
            notifications: true,
            autoConfirm: false,
            theme: 'blue',
            language: 'en',
            showProfile: false,
            profile: { name: '', email: '' }
        };
        setSettings(defaults);
        localStorage.setItem('appSettings', JSON.stringify(defaults));
        document.body.classList.remove('dark-mode');
        document.documentElement.style.setProperty('--accent-primary', '#3b82f6');
        setSaved(false);
    };

    const themeOptions = [
        { value: 'blue', label: 'Blue', class: 'theme-blue' },
        { value: 'purple', label: 'Purple', class: 'theme-purple' },
        { value: 'green', label: 'Green', class: 'theme-green' },
        { value: 'orange', label: 'Orange', class: 'theme-orange' }
    ];

    return (
        <div className="settings-page">
            <div className="settings-container">
                <div className="settings-header fade-in-up">
                    <h1 className="settings-title">Settings</h1>
                    <p className="settings-subtitle">Personalize your experience</p>
                </div>

                <div className="profile-section fade-in-up">
                    <div className="profile-avatar">👤</div>
                    <div className="toggle-container" onClick={() => handleToggle('showProfile')}>
                        <div>
                            <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Profile</div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{settings.profile.name || 'Guest'}</div>
                        </div>
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                checked={settings.showProfile}
                                onChange={(e) => handleToggle('showProfile')}
                            />
                            <span className="slider"></span>
                        </label>
                    </div>

                    {settings.showProfile && (
                        <>
                            <div className="profile-field">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="profile.name"
                                    value={settings.profile.name}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div className="profile-field">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="profile.email"
                                    value={settings.profile.email}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </>
                    )}
                </div>

                <div className="settings-grid">
                    <div className="setting-card fade-in-up">
                        <h3>Appearance</h3>

                        <div className="toggle-container">
                            <div className="toggle-label">Dark Mode</div>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    name="darkMode"
                                    checked={settings.darkMode}
                                    onChange={handleChange}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>

                        <div className="toggle-container">
                            <div className="toggle-label">Theme Color</div>
                            <select
                                name="theme"
                                value={settings.theme}
                                onChange={handleChange}
                                className="form-input"
                                style={{ marginLeft: 'auto', minWidth: '120px' }}
                            >
                                {themeOptions.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="theme-preview-grid">
                            {themeOptions.map(option => (
                                <div
                                    key={option.value}
                                    className={`theme-option ${settings.theme === option.value ? 'selected' : ''}`}
                                    style={{
                                        background: option.value === 'blue' ? '#3b82f6' :
                                            option.value === 'purple' ? '#8b5cf6' :
                                                option.value === 'green' ? '#10b981' : '#f59e0b'
                                    }}
                                    onClick={() => setSettings(prev => ({ ...prev, theme: option.value }))}
                                ></div>
                            ))}
                        </div>
                    </div>

                    <div className="setting-card fade-in-up">
                        <h3>Notifications</h3>

                        <div className="toggle-container">
                            <div className="toggle-label">Email Notifications</div>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    name="notifications"
                                    checked={settings.notifications}
                                    onChange={handleChange}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>

                        <div className="toggle-container">
                            <div className="toggle-label">Auto-confirm Recurring</div>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    name="autoConfirm"
                                    checked={settings.autoConfirm}
                                    onChange={handleChange}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>

                        <div className="toggle-container">
                            <div className="toggle-label">Language</div>
                            <select
                                name="language"
                                value={settings.language}
                                onChange={handleChange}
                                className="form-input"
                                style={{ marginLeft: 'auto', minWidth: '120px' }}
                            >
                                <option value="en">English</option>
                                <option value="es">Español</option>
                                <option value="fr">Français</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="save-actions">
                    <button
                        className={`save-settings-btn ${saved ? 'save-success' : ''} ${saving ? 'disabled' : ''}`}
                        onClick={handleSave}
                        disabled={saving}
                    >
                        {saving ? (
                            <>
                                <div className="spinner-border" style={{ width: '20px', height: '20px', marginRight: '0.5rem' }}></div>
                                Saving...
                            </>
                        ) : saved ? (
                            '✅ Saved!'
                        ) : (
                            'Save Changes'
                        )}
                    </button>
                    <button className="reset-btn" onClick={handleReset}>
                        Reset to Defaults
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;

