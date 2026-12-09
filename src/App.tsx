import { useEffect } from 'react';
import HomeScreen from './screens/HomeScreen';
import TestScreen from './screens/TestScreen';
import ResultScreen from './screens/ResultScreen';
import HistoryScreen from './screens/HistoryScreen';
import MissionScreen from './screens/MissionScreen';
import { useAppStore } from './store/appStore';

function App() {
  const route = useAppStore((s) => s.route);
  const checkAndUpdateStreak = useAppStore((s) => s.checkAndUpdateStreak);

  useEffect(() => {
    checkAndUpdateStreak();
  }, [checkAndUpdateStreak]);

  switch (route.name) {
    case 'test':
      return <TestScreen testId={route.testId} />;
    case 'result':
      return <ResultScreen resultId={route.resultId} />;
    case 'history':
      return <HistoryScreen />;
    case 'mission':
      return <MissionScreen />;
    case 'home':
    default:
      return <HomeScreen />;
  }
}

export default App;
