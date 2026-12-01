import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import BirthdaySurprise from './pages/BirthdaySurprise';
import Login from './components/Login';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      {unlocked ? <BirthdaySurprise /> : <Login onUnlock={() => setUnlocked(true)} />}
    </MotionConfig>
  );
}
