import { useState, useEffect } from 'react';
import './BruteForceLevel.css';

function BruteForceLevel({ onComplete, onBack }) {
    const [isRunning, setIsRunning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [attempts, setAttempts] = useState(0);
    const [foundPassword, setFoundPassword] = useState('');
    const [terminalLog, setTerminalLog] = useState([
        '> Encrypted password hash detected: 5f4dcc3b5aa765d61d8327deb882cf99',
        '> Initializing brute force attack...',
        '> Loading password dictionary...'
    ]);

    const targetPassword = 'password';
    const commonPasswords = [
        '123456', 'password', 'admin', 'qwerty', 'letmein',
        'welcome', 'monkey', 'dragon', 'master', 'sunshine'
    ];

    useEffect(() => {
        if (isRunning && progress < 100) {
            const interval = setInterval(() => {
                setProgress(prev => {
                    const newProgress = Math.min(prev + 2, 100);

                    // Simulate trying passwords
                    if (newProgress % 10 === 0) {
                        const attemptNum = Math.floor(newProgress / 10);
                        if (attemptNum < commonPasswords.length) {
                            const testPassword = commonPasswords[attemptNum];
                            setAttempts(attemptNum + 1);

                            setTerminalLog(prev => [
                                ...prev,
                                `> Attempt ${attemptNum + 1}: Testing "${testPassword}"...`
                            ]);

                            if (testPassword === targetPassword) {
                                setFoundPassword(testPassword);
                                setTerminalLog(prev => [
                                    ...prev,
                                    '> ✓ PASSWORD FOUND!',
                                    `> Decrypted password: "${testPassword}"`,
                                    '> Hash cracked successfully!'
                                ]);
                                setIsRunning(false);
                                return 100;
                            } else {
                                setTerminalLog(prev => [
                                    ...prev,
                                    '> ✗ Failed. Trying next...'
                                ]);
                            }
                        }
                    }

                    return newProgress;
                });
            }, 100);

            return () => clearInterval(interval);
        }
    }, [isRunning, progress]);

    const startBruteForce = () => {
        setIsRunning(true);
        setProgress(0);
        setAttempts(0);
        setFoundPassword('');
        setTerminalLog([
            '> Encrypted password hash detected: 5f4dcc3b5aa765d61d8327deb882cf99',
            '> Initializing brute force attack...',
            '> Loading password dictionary...',
            '> Starting automated password testing...'
        ]);
    };

    return (
        <div className="screen brute-force-screen">
            <div className="screen-content">
                <div className="screen-header">
                    <button className="back-button" onClick={onBack}>
                        ← BACK
                    </button>
                    <h2>LEVEL 03: BRUTE FORCE ATTACK</h2>
                </div>

                <div className="level-intro">
                    <h3>🎯 OBJECTIVE</h3>
                    <p>
                        Crack the encrypted password using a brute force dictionary attack.
                        The system will automatically test common passwords against the hash.
                    </p>
                </div>

                <div className="attack-panel">
                    <div className="attack-header">
                        <h3>🔐 PASSWORD CRACKER</h3>
                        <div className="attack-stats">
                            <div className="stat">
                                <span className="stat-label">Attempts:</span>
                                <span className="stat-value">{attempts}</span>
                            </div>
                            <div className="stat">
                                <span className="stat-label">Progress:</span>
                                <span className="stat-value">{progress}%</span>
                            </div>
                        </div>
                    </div>

                    <div className="progress-section">
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    {!isRunning && progress === 0 && (
                        <button className="attack-button" onClick={startBruteForce}>
                            START BRUTE FORCE ATTACK
                        </button>
                    )}

                    {isRunning && (
                        <div className="status-message running">
                            <div className="spinner">⚙️</div>
                            <span>Attack in progress...</span>
                        </div>
                    )}

                    {foundPassword && (
                        <div className="status-message success">
                            <div className="success-icon">✓</div>
                            <div>
                                <strong>Password Cracked!</strong>
                                <div className="cracked-password">"{foundPassword}"</div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="terminal">
                    {terminalLog.map((line, index) => (
                        <div
                            key={index}
                            className={`terminal-line ${line.includes('✓') ? 'terminal-success' :
                                    line.includes('✗') ? 'terminal-error' :
                                        'terminal-output'
                                }`}
                        >
                            {line}
                        </div>
                    ))}
                </div>

                {foundPassword && (
                    <button className="complete-button" onClick={onComplete}>
                        CONTINUE TO NEXT LEVEL
                    </button>
                )}

                <div className="info-box">
                    <h4>💡 How Brute Force Attacks Work:</h4>
                    <ul>
                        <li>Systematically tries every possible password combination</li>
                        <li>Dictionary attacks use common passwords first</li>
                        <li>Weak passwords can be cracked in seconds</li>
                        <li>Strong passwords with special characters take much longer</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default BruteForceLevel;
