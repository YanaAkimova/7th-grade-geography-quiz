import { useState } from 'react';
import { GEOGRAPHY_QUESTIONS } from './data/questions';
import { AnswerRecord, QuizMode, QuizQuestion } from './types/quiz';
import { HeroCover } from './components/HeroCover';
import { QuizArena } from './components/QuizArena';
import { ResultsDebrief } from './components/ResultsDebrief';
import { playTone } from './utils/sound';

type AppScreen = 'cover' | 'quiz' | 'results';

function shuffleQuestions(list: QuizQuestion[]): QuizQuestion[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('cover');
  const [studentName, setStudentName] = useState('');
  const [mode, setMode] = useState<QuizMode>('explorer');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);

  const [activeQuestions, setActiveQuestions] =
    useState<QuizQuestion[]>(GEOGRAPHY_QUESTIONS);
  const [quizRunKey, setQuizRunKey] = useState(0);

  const [finalAnswers, setFinalAnswers] = useState<AnswerRecord[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const handleToggleMusic = () => {
    setMusicEnabled((prev) => !prev);
  };

  const handleStartQuiz = () => {
    playTone('click', soundEnabled);
    setActiveQuestions(GEOGRAPHY_QUESTIONS);
    setQuizRunKey((k) => k + 1);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishQuiz = (
    answers: AnswerRecord[],
    seconds: number,
    streakMax: number
  ) => {
    setFinalAnswers(answers);
    setElapsedSeconds(seconds);
    setBestStreak(streakMax);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryAll = (shuffle: boolean) => {
    playTone('click', soundEnabled);
    setActiveQuestions(
      shuffle ? shuffleQuestions(GEOGRAPHY_QUESTIONS) : GEOGRAPHY_QUESTIONS
    );
    setQuizRunKey((k) => k + 1);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryMissed = (missed: QuizQuestion[]) => {
    playTone('click', soundEnabled);
    setActiveQuestions(missed);
    setQuizRunKey((k) => k + 1);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    playTone('click', soundEnabled);
    setScreen('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {screen === 'cover' && (
        <HeroCover
          studentName={studentName}
          onNameChange={setStudentName}
          mode={mode}
          onModeChange={setMode}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          musicEnabled={musicEnabled}
          onToggleMusic={handleToggleMusic}
          onStartQuiz={handleStartQuiz}
        />
      )}

      {screen === 'quiz' && (
        <QuizArena
          key={quizRunKey}
          questions={activeQuestions}
          mode={mode}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onFinish={handleFinishQuiz}
          onExitHome={handleBackHome}
        />
      )}

      {screen === 'results' && (
        <ResultsDebrief
          studentName={studentName}
          onNameChange={setStudentName}
          questions={activeQuestions}
          answers={finalAnswers}
          elapsedSeconds={elapsedSeconds}
          bestStreak={bestStreak}
          onRetryAll={handleRetryAll}
          onRetryMissed={handleRetryMissed}
          onBackHome={handleBackHome}
        />
      )}
    </>
  );
}
