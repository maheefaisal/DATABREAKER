import { useState, useEffect } from 'react';
import './VictoryScreen.css';

function VictoryScreen({ onRestart }) {
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowContent(true), 500);
        return () => clearTimeout(timer);
    }, []);

    const achievements = [
        { icon: '🔓', title: 'SQL Injector', description: 'Bypassed authentication using SQL injection' },
        { icon: '🎭', title: 'Social Engineer', description: 'Exploited human psychology for information' },
        { icon: '🔐', title: 'Password Cracker', description: 'Cracked encrypted passwords with brute force' },
        { icon: '💾', title: 'Data Thief', description: 'Successfully exfiltrated sensitive database records' }
    ];

    return (
        <div className="screen victory-screen">
            <div className={`screen-content ${showContent ? 'fade-in' : ''}`}>
                <div className="victory-header">
                    <div className="trophy-icon">🏆</div>
                    <h1 className="victory-title">MISSION COMPLETE</h1>
                    <div className="victory-subtitle">All Training Modules Completed</div>
                </div>

                <div className="victory-message">
                    <p className="mb-md">
                        Congratulations, hacker! You've successfully completed all training modules
                        and learned the fundamentals of how data breaches occur.
                    </p>
                    <div className="warning-box">
                        <div className="warning-icon">⚠️</div>
                        <div>
                            <strong>REMEMBER:</strong> This knowledge is for educational purposes only.
                            Use it to protect systems, not to harm them. Unauthorized access is illegal
                            and unethical.
                        </div>
                    </div>
                </div>

                <div className="achievements-section">
                    <h2 className="achievements-title">🎖️ ACHIEVEMENTS UNLOCKED</h2>
                    <div className="achievements-grid">
                        {achievements.map((achievement, index) => (
                            <div key={index} className="achievement-card">
                                <div className="achievement-icon">{achievement.icon}</div>
                                <h3 className="achievement-title">{achievement.title}</h3>
                                <p className="achievement-description">{achievement.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="learning-summary">
                    <h3>📚 What You've Learned:</h3>
                    <ul>
                        <li>
                            <strong>SQL Injection:</strong> How attackers manipulate database queries
                            through unsanitized user input
                        </li>
                        <li>
                            <strong>Social Engineering:</strong> The importance of protecting personal
                            information and using strong security questions
                        </li>
                        <li>
                            <strong>Brute Force Attacks:</strong> Why strong, unique passwords are
                            essential for security
                        </li>
                        <li>
                            <strong>Data Exfiltration:</strong> How attackers navigate and steal data
                            from compromised systems
                        </li>
                    </ul>
                </div>

                <div className="security-tips">
                    <h3>🛡️ How to Protect Yourself:</h3>
                    <div className="tips-grid">
                        <div className="tip-card">
                            <div className="tip-icon">🔒</div>
                            <h4>Use Strong Passwords</h4>
                            <p>12+ characters with mixed case, numbers, and symbols</p>
                        </div>
                        <div className="tip-card">
                            <div className="tip-icon">🔑</div>
                            <h4>Enable 2FA</h4>
                            <p>Two-factor authentication adds an extra layer of security</p>
                        </div>
                        <div className="tip-card">
                            <div className="tip-icon">🚫</div>
                            <h4>Limit Personal Info</h4>
                            <p>Be cautious about what you share on social media</p>
                        </div>
                        <div className="tip-card">
                            <div className="tip-icon">🔄</div>
                            <h4>Regular Updates</h4>
                            <p>Keep software and systems up to date with security patches</p>
                        </div>
                    </div>
                </div>

                <button className="restart-button" onClick={onRestart}>
                    RESTART TRAINING
                </button>

                <div className="footer-credits">
                    <p>DATABREAKER: Android Edition</p>
                    <p className="credits-subtitle">Educational Cybersecurity Simulator</p>
                </div>
            </div>
        </div>
    );
}

export default VictoryScreen;
