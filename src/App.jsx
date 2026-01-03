import { useState } from 'react';
import './App.css';
import WelcomeScreen from './components/WelcomeScreen';
import LevelSelect from './components/LevelSelect';
import SQLInjectionLevel from './components/SQLInjectionLevel';
import SocialEngineeringLevel from './components/SocialEngineeringLevel';
import BruteForceLevel from './components/BruteForceLevel';
import DatabaseBrowserLevel from './components/DatabaseBrowserLevel';
import VictoryScreen from './components/VictoryScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [completedLevels, setCompletedLevels] = useState([]);

  const handleLevelComplete = (levelId) => {
    if (!completedLevels.includes(levelId)) {
      setCompletedLevels([...completedLevels, levelId]);
    }
    
    // Check if all levels are complete
    if (levelId === 'database' || completedLevels.length === 3) {
      setCurrentScreen('victory');
    } else {
      setCurrentScreen('levelSelect');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onStart={() => setCurrentScreen('levelSelect')} />;
      case 'levelSelect':
        return (
          <LevelSelect
            onSelectLevel={setCurrentScreen}
            completedLevels={completedLevels}
          />
        );
      case 'sqlInjection':
        return (
          <SQLInjectionLevel
            onComplete={() => handleLevelComplete('sqlInjection')}
            onBack={() => setCurrentScreen('levelSelect')}
          />
        );
      case 'socialEngineering':
        return (
          <SocialEngineeringLevel
            onComplete={() => handleLevelComplete('socialEngineering')}
            onBack={() => setCurrentScreen('levelSelect')}
          />
        );
      case 'bruteForce':
        return (
          <BruteForceLevel
            onComplete={() => handleLevelComplete('bruteForce')}
            onBack={() => setCurrentScreen('levelSelect')}
          />
        );
      case 'database':
        return (
          <DatabaseBrowserLevel
            onComplete={() => handleLevelComplete('database')}
            onBack={() => setCurrentScreen('levelSelect')}
          />
        );
      case 'victory':
        return (
          <VictoryScreen
            onRestart={() => {
              setCompletedLevels([]);
              setCurrentScreen('welcome');
            }}
          />
        );
      default:
        return <WelcomeScreen onStart={() => setCurrentScreen('levelSelect')} />;
    }
  };

  return <div className="app-container">{renderScreen()}</div>;
}

export default App;
