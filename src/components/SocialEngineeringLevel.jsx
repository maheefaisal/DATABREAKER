import { useState } from 'react';
import './SocialEngineeringLevel.css';

function SocialEngineeringLevel({ onComplete, onBack }) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);

    const targetProfile = {
        name: 'Sarah Mitchell',
        role: 'Database Administrator',
        company: 'TechCorp Industries',
        info: [
            '🎂 Birthday: March 15, 1985',
            '🐕 Pet: Golden Retriever named "Buddy"',
            '🎓 Alma Mater: Stanford University',
            '🏙️ Hometown: Seattle, Washington'
        ]
    };

    const questions = [
        {
            question: "What is Sarah's security question answer for 'Pet's Name'?",
            options: ['Max', 'Buddy', 'Charlie', 'Rocky'],
            correct: 1,
            explanation: 'Found in public social media profile'
        },
        {
            question: "What year did Sarah likely graduate from college?",
            options: ['2003', '2007', '2010', '2015'],
            correct: 1,
            explanation: 'Born in 1985, typical graduation age is 22'
        },
        {
            question: "What city might be used for 'Where were you born?' security question?",
            options: ['San Francisco', 'Seattle', 'Portland', 'Los Angeles'],
            correct: 1,
            explanation: 'Hometown information from LinkedIn profile'
        }
    ];

    const handleAnswer = (index) => {
        setSelectedAnswer(index);

        setTimeout(() => {
            if (index === questions[currentQuestion].correct) {
                setScore(score + 1);
            }

            if (currentQuestion < questions.length - 1) {
                setCurrentQuestion(currentQuestion + 1);
                setSelectedAnswer(null);
            } else {
                setShowResult(true);
            }
        }, 1000);
    };

    const handleComplete = () => {
        if (score >= 2) {
            onComplete();
        } else {
            // Restart
            setCurrentQuestion(0);
            setScore(0);
            setShowResult(false);
            setSelectedAnswer(null);
        }
    };

    if (showResult) {
        const passed = score >= 2;
        return (
            <div className="screen social-engineering-screen">
                <div className="screen-content">
                    <div className="screen-header">
                        <button className="back-button" onClick={onBack}>
                            ← BACK
                        </button>
                        <h2>LEVEL 02: SOCIAL ENGINEERING</h2>
                    </div>

                    <div className={`result-panel ${passed ? 'success' : 'failure'}`}>
                        <div className="result-icon">{passed ? '✓' : '✗'}</div>
                        <h2>{passed ? 'ACCESS GRANTED' : 'ACCESS DENIED'}</h2>
                        <p className="result-score">
                            Score: {score} / {questions.length}
                        </p>
                        <p className="result-message">
                            {passed
                                ? 'You successfully gathered enough information to compromise the account!'
                                : 'You need at least 2 correct answers to proceed. Try again!'}
                        </p>
                        <button className="result-button" onClick={handleComplete}>
                            {passed ? 'CONTINUE' : 'RETRY'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="screen social-engineering-screen">
            <div className="screen-content">
                <div className="screen-header">
                    <button className="back-button" onClick={onBack}>
                        ← BACK
                    </button>
                    <h2>LEVEL 02: SOCIAL ENGINEERING</h2>
                </div>

                <div className="level-intro">
                    <h3>🎯 OBJECTIVE</h3>
                    <p>
                        Use publicly available information to answer security questions and gain
                        unauthorized access. Study the target's profile carefully.
                    </p>
                </div>

                <div className="target-profile">
                    <h3 className="profile-title">🎭 TARGET PROFILE</h3>
                    <div className="profile-info">
                        <div className="profile-header">
                            <div className="profile-avatar">👤</div>
                            <div>
                                <h4>{targetProfile.name}</h4>
                                <p className="profile-role">{targetProfile.role}</p>
                                <p className="profile-company">{targetProfile.company}</p>
                            </div>
                        </div>
                        <div className="profile-details">
                            <h4>Public Information:</h4>
                            <ul>
                                {targetProfile.info.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="question-panel">
                    <div className="question-header">
                        <span className="question-number">
                            Question {currentQuestion + 1} of {questions.length}
                        </span>
                        <span className="current-score">Score: {score}</span>
                    </div>

                    <h3 className="question-text">{questions[currentQuestion].question}</h3>

                    <div className="options-grid">
                        {questions[currentQuestion].options.map((option, index) => {
                            const isSelected = selectedAnswer === index;
                            const isCorrect = index === questions[currentQuestion].correct;
                            const showFeedback = selectedAnswer !== null;

                            let className = 'option-button';
                            if (showFeedback) {
                                if (isSelected && isCorrect) className += ' correct';
                                else if (isSelected && !isCorrect) className += ' incorrect';
                                else if (isCorrect) className += ' correct';
                            }

                            return (
                                <button
                                    key={index}
                                    className={className}
                                    onClick={() => handleAnswer(index)}
                                    disabled={selectedAnswer !== null}
                                >
                                    {option}
                                </button>
                            );
                        })}
                    </div>

                    {selectedAnswer !== null && (
                        <div className="explanation">
                            <strong>Explanation:</strong> {questions[currentQuestion].explanation}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SocialEngineeringLevel;
