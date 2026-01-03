import { useState, useEffect } from 'react';
import './WelcomeScreen.css';

function WelcomeScreen({ onStart }) {
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowContent(true), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="screen welcome-screen">
            <div className={`screen-content ${showContent ? 'fade-in' : ''}`}>
                <div className="welcome-header">
                    <div className="skull-icon">💀</div>
                    <h1 className="welcome-title">DATABREAKER</h1>
                    <div className="welcome-subtitle">Android Edition</div>
                </div>

                <div className="welcome-description">
                    <p className="mb-md">
                        Welcome to the underground, hacker. Your mission: breach corporate databases
                        and expose their vulnerabilities.
                    </p>
                    <p className="mb-md">
                        This is an <strong>educational simulation</strong> designed to teach you how
                        real-world data breaches occur.
                    </p>
                    <div className="warning-box">
                        <div className="warning-icon">⚠️</div>
                        <div>
                            <strong>EDUCATIONAL PURPOSES ONLY</strong>
                            <br />
                            Unauthorized access to computer systems is illegal.
                        </div>
                    </div>
                </div>

                <div className="mission-brief">
                    <h3 className="mb-md">YOUR TRAINING MODULES:</h3>
                    <ul className="mission-list">
                        <li>🔓 SQL Injection Attack</li>
                        <li>🎭 Social Engineering</li>
                        <li>🔐 Brute Force Decryption</li>
                        <li>💾 Database Exfiltration</li>
                    </ul>
                </div>

                <button className="start-button" onClick={onStart}>
                    INITIATE TRAINING
                </button>

                <div className="footer-text">
                    <p>System Status: <span className="text-success">ONLINE</span></p>
                    <p>Security Level: <span className="text-error">COMPROMISED</span></p>
                </div>
            </div>
        </div>
    );
}

export default WelcomeScreen;
