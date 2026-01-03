import './LevelSelect.css';

function LevelSelect({ onSelectLevel, completedLevels }) {
    const levels = [
        {
            id: 'sqlInjection',
            number: '01',
            title: 'SQL Injection',
            description: 'Bypass login authentication using SQL injection techniques',
            icon: '🔓',
            difficulty: 'BEGINNER'
        },
        {
            id: 'socialEngineering',
            number: '02',
            title: 'Social Engineering',
            description: 'Exploit human psychology to gather sensitive information',
            icon: '🎭',
            difficulty: 'INTERMEDIATE'
        },
        {
            id: 'bruteForce',
            number: '03',
            title: 'Brute Force Attack',
            description: 'Crack encrypted passwords using computational power',
            icon: '🔐',
            difficulty: 'INTERMEDIATE'
        },
        {
            id: 'database',
            number: '04',
            title: 'Data Exfiltration',
            description: 'Navigate and extract data from compromised database',
            icon: '💾',
            difficulty: 'ADVANCED'
        }
    ];

    return (
        <div className="screen level-select-screen">
            <div className="screen-content">
                <div className="screen-header">
                    <div>
                        <h1>MISSION SELECT</h1>
                        <p className="header-subtitle">Choose your training module</p>
                    </div>
                    <div className="progress-indicator">
                        <span className="progress-text">
                            {completedLevels.length} / {levels.length}
                        </span>
                    </div>
                </div>

                <div className="level-grid">
                    {levels.map((level) => {
                        const isCompleted = completedLevels.includes(level.id);

                        return (
                            <div
                                key={level.id}
                                className={`level-card ${isCompleted ? 'completed' : ''}`}
                                onClick={() => onSelectLevel(level.id)}
                            >
                                <div className="level-number">{level.number}</div>
                                <div className="level-icon">{level.icon}</div>
                                <h3 className="level-title">{level.title}</h3>
                                <p className="level-description">{level.description}</p>
                                <div className="level-footer">
                                    <span className={`difficulty-badge ${level.difficulty.toLowerCase()}`}>
                                        {level.difficulty}
                                    </span>
                                    {isCompleted && (
                                        <span className="completed-badge">✓ COMPLETED</span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="stats-panel">
                    <div className="stat-item">
                        <div className="stat-label">Total Progress</div>
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${(completedLevels.length / levels.length) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LevelSelect;
