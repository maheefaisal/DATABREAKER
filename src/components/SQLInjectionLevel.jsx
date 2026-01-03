import { useState } from 'react';
import './SQLInjectionLevel.css';

function SQLInjectionLevel({ onComplete, onBack }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [terminalOutput, setTerminalOutput] = useState([
        { type: 'system', text: '> System: Corporate login portal detected' },
        { type: 'system', text: '> Analyzing security vulnerabilities...' },
        { type: 'success', text: '> SQL injection vulnerability found!' },
        { type: 'info', text: '> Hint: Try entering SQL code in the username field' }
    ]);
    const [attempts, setAttempts] = useState(0);
    const [showHints, setShowHints] = useState(false);

    const hints = [
        "SQL injection allows you to manipulate database queries",
        "Try: ' OR '1'='1",
        "The -- symbol comments out the rest of the SQL query",
        "Common payload: admin' --"
    ];

    const checkInjection = (user, pass) => {
        // Check for SQL injection patterns
        const sqlPatterns = [
            /'\s*OR\s*'1'\s*=\s*'1/i,
            /'\s*OR\s*1\s*=\s*1/i,
            /admin'\s*--/i,
            /'\s*OR\s*true\s*--/i,
            /'.*--/i
        ];

        return sqlPatterns.some(pattern => pattern.test(user));
    };

    const handleLogin = (e) => {
        e.preventDefault();
        setAttempts(attempts + 1);

        const newOutput = [...terminalOutput];
        newOutput.push({
            type: 'input',
            text: `> Attempting login with username: ${username}`
        });

        if (checkInjection(username, password)) {
            newOutput.push({ type: 'success', text: '> SQL injection successful!' });
            newOutput.push({ type: 'success', text: '> Bypassing authentication...' });
            newOutput.push({ type: 'success', text: '> Access granted! Database compromised.' });
            setTerminalOutput(newOutput);

            setTimeout(() => {
                onComplete();
            }, 2000);
        } else {
            newOutput.push({ type: 'error', text: '> Authentication failed' });
            newOutput.push({
                type: 'info',
                text: `> Attempt ${attempts + 1}/5 - Try using SQL injection techniques`
            });
            setTerminalOutput(newOutput);
        }
    };

    const useSuggestion = (suggestion) => {
        setUsername(suggestion);
    };

    return (
        <div className="screen sql-injection-screen">
            <div className="screen-content">
                <div className="screen-header">
                    <button className="back-button" onClick={onBack}>
                        ← BACK
                    </button>
                    <h2>LEVEL 01: SQL INJECTION</h2>
                </div>

                <div className="level-intro">
                    <h3>🎯 OBJECTIVE</h3>
                    <p>
                        Bypass the login authentication system using SQL injection. The database
                        query is vulnerable to manipulation through user input.
                    </p>
                </div>

                <div className="terminal">
                    {terminalOutput.map((line, index) => (
                        <div key={index} className={`terminal-line terminal-${line.type}`}>
                            {line.text}
                        </div>
                    ))}
                </div>

                <div className="login-panel">
                    <h3 className="panel-title">🔐 CORPORATE LOGIN PORTAL</h3>
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label>Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter username or SQL payload"
                                autoComplete="off"
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                autoComplete="off"
                            />
                        </div>
                        <button type="submit" className="submit-button">
                            ATTEMPT LOGIN
                        </button>
                    </form>
                </div>

                <div className="hints-section">
                    <button
                        className="hints-toggle"
                        onClick={() => setShowHints(!showHints)}
                    >
                        {showHints ? '▼' : '▶'} SHOW HINTS & PAYLOADS
                    </button>

                    {showHints && (
                        <div className="hints-content">
                            <h4>Common SQL Injection Payloads:</h4>
                            <div className="payload-list">
                                {hints.map((hint, index) => (
                                    <div key={index} className="hint-item">
                                        <span>{hint}</span>
                                        {index > 0 && (
                                            <button
                                                className="use-button"
                                                onClick={() => useSuggestion(hint.replace('Try: ', '').replace('Common payload: ', ''))}
                                            >
                                                USE
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SQLInjectionLevel;
