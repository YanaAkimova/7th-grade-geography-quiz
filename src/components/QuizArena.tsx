import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Globe2,
  Home,
  Lightbulb,
  MapPin,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { AnswerRecord, QuizMode, QuizQuestion } from '../types/quiz';
import { GeoDiagram } from './GeoDiagrams';
import { playTone } from '../utils/sound';

interface QuizArenaProps {
  questions: QuizQuestion[];
  mode: QuizMode;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onFinish: (answers: AnswerRecord[], elapsedSeconds: number, bestStreak: number) => void;
  onExitHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const QuizArena: React.FC<QuizArenaProps> = ({
  questions,
  mode,
  soundEnabled,
  onToggleSound,
  onFinish,
  onExitHome,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [brokenPhotoIds, setBrokenPhotoIds] = useState<Record<number, boolean>>({});

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const correctCount = answers.filter((a) => a.isCorrect).length;

  // Elapsed timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    const isCorrect = index === currentQuestion.correctIndex;

    if (isCorrect) {
      playTone('correct', soundEnabled);
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > bestStreak) {
        setBestStreak(nextStreak);
      }
    } else {
      playTone('wrong', soundEnabled);
      setStreak(0);
    }

    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedIndex: index,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (!isAnswered) return;
    if (currentIndex + 1 < questions.length) {
      playTone('click', soundEnabled);
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      playTone('complete', soundEnabled);
      onFinish(answers, elapsedSeconds, bestStreak);
    }
  };

  // Keyboard shortcuts: A-D / 1-4 to pick, Enter to continue
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (confirmExit) return;
      const key = e.key.toUpperCase();
      if (!isAnswered) {
        const maxOpts = currentQuestion.options.length;
        const letterIdx = OPTION_LETTERS.indexOf(key);
        const numIdx = ['1', '2', '3', '4'].indexOf(key);
        const chosen = letterIdx !== -1 ? letterIdx : numIdx;
        if (chosen >= 0 && chosen < maxOpts) {
          e.preventDefault();
          handleSelectOption(chosen);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className="min-h-screen bg-[#050914] atlas-grid-bg flex flex-col">
      {/* Top Expedition Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#050914]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            {!confirmExit ? (
              <button
                type="button"
                onClick={() =>
                  answers.length > 0 ? setConfirmExit(true) : onExitHome()
                }
                className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 border border-slate-700/80 hover:border-sky-400/60 hover:text-white transition cursor-pointer"
                title="Back to Title Screen"
              >
                <Home className="h-3.5 w-3.5 text-sky-400" />
                <span className="hidden sm:inline">Cover</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 rounded-lg bg-rose-950/80 px-2.5 py-1 border border-rose-500/40 text-xs">
                <span className="text-rose-200 font-medium">Exit quiz?</span>
                <button
                  type="button"
                  onClick={onExitHome}
                  className="rounded bg-rose-500 px-2 py-0.5 font-semibold text-white hover:bg-rose-400 cursor-pointer"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmExit(false)}
                  className="rounded bg-slate-800 px-2 py-0.5 text-slate-300 hover:text-white cursor-pointer"
                >
                  No
                </button>
              </div>
            )}

            <div className="hidden sm:flex items-center gap-2 pl-1">
              <Globe2 className="h-4 w-4 text-sky-400" />
              <span className="font-display text-sm font-bold text-white">
                GeoQuest Grade 7
              </span>
            </div>
          </div>

          {/* Center Score & Streak */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-900/90 px-3 py-1.5 border border-slate-800 font-mono-tech text-xs">
              <span className="text-slate-400">Score:</span>
              <span className="font-bold text-emerald-400">{correctCount}</span>
              <span className="text-slate-500">/ {questions.length}</span>
            </div>

            {streak >= 2 && (
              <div className="flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1.5 border border-amber-400/40 font-mono-tech text-xs font-bold text-amber-300 animate-fade-slide-up">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span>{streak}</span>
              </div>
            )}

            {mode === 'navigator' ? (
              <div className="flex items-center gap-1.5 rounded-lg bg-slate-900/90 px-2.5 py-1.5 border border-slate-800 font-mono-tech text-xs text-sky-300">
                <Clock className="h-3.5 w-3.5" />
                <span>{formatTime(elapsedSeconds)}</span>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-1.5 rounded-lg bg-slate-900/90 px-2.5 py-1.5 border border-slate-800 text-xs text-slate-300">
                <Compass className="h-3.5 w-3.5 text-sky-400" />
                <span>Explorer Mode</span>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
              className="rounded-lg bg-slate-900 p-1.5 text-slate-300 border border-slate-800 hover:border-sky-400/50 hover:text-white transition cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-500" />
              )}
            </button>
          </div>
        </div>

        {/* 20-Segment Progress Track */}
        <div className="mx-auto max-w-5xl px-4 pb-3 sm:px-6">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              Destination {String(currentIndex + 1).padStart(2, '0')} of{' '}
              {questions.length}
            </span>
            <span className="font-mono-tech text-[11px] text-slate-400">
              {Math.round(((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100)}%
              Charted
            </span>
          </div>
          <div
            className="grid gap-1"
            style={{
              gridTemplateColumns: `repeat(${questions.length}, minmax(0, 1fr))`,
            }}
          >
            {questions.map((q, idx) => {
              const ans = answers[idx];
              let barColor = 'bg-slate-800';
              if (ans) {
                barColor = ans.isCorrect ? 'bg-emerald-400' : 'bg-rose-400';
              } else if (idx === currentIndex) {
                barColor = 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]';
              }
              return (
                <div
                  key={q.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${barColor}`}
                  title={`Question ${idx + 1}: ${q.category}`}
                />
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Question Workspace */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-8">
        <div
          key={currentQuestion.id}
          className="rounded-3xl bg-slate-900/85 border border-slate-700/80 p-5 sm:p-7 shadow-2xl backdrop-blur-xl space-y-5 animate-fade-slide-up"
        >
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold border ${
                  currentQuestion.type === 'true-false'
                    ? 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                    : 'bg-sky-500/15 text-sky-300 border-sky-400/30'
                }`}
              >
                {currentQuestion.type === 'true-false'
                  ? 'Myth or Fact?'
                  : 'Multiple Choice'}
              </span>
              <span className="rounded-lg bg-slate-800/90 px-2.5 py-1 text-xs font-medium text-slate-200 border border-slate-700">
                {currentQuestion.category}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>{currentQuestion.coordinates}</span>
            </div>
          </div>

          {/* Visual Diagram or Real Field Photography */}
          {currentQuestion.diagramId && (
            <div className="overflow-hidden rounded-2xl border border-slate-700/70 bg-[#070D1F] aspect-[640/230] max-h-60 w-full flex items-center justify-center">
              <GeoDiagram id={currentQuestion.diagramId} />
            </div>
          )}

          {currentQuestion.photoUrl && !brokenPhotoIds[currentQuestion.id] && (
            <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950 h-48 sm:h-60 w-full">
              <img
                src={currentQuestion.photoUrl}
                alt={currentQuestion.photoAlt || currentQuestion.category}
                onError={() =>
                  setBrokenPhotoIds((prev) => ({
                    ...prev,
                    [currentQuestion.id]: true,
                  }))
                }
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              {currentQuestion.photoCredit && (
                <div className="absolute bottom-3 left-3 rounded-lg bg-slate-950/80 px-2.5 py-1 font-mono-tech text-[11px] text-slate-200 border border-slate-700/80 backdrop-blur-sm">
                  {currentQuestion.photoCredit}
                </div>
              )}
            </div>
          )}

          {/* Question Text */}
          <h2 className="font-display text-lg font-bold leading-snug text-white sm:text-2xl">
            {currentQuestion.question}
          </h2>

          {/* Answer Options */}
          <div
            className={`grid gap-3 ${
              currentQuestion.type === 'true-false'
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let cardClasses =
                'border-slate-700/90 bg-slate-950/70 text-slate-200 hover:border-sky-400/70 hover:bg-slate-800/80';
              let badgeClasses =
                'bg-slate-800 text-slate-300 border-slate-700';

              if (isAnswered) {
                if (isCorrectOption) {
                  cardClasses =
                    'border-emerald-400 bg-emerald-500/15 text-white shadow-lg shadow-emerald-500/10';
                  badgeClasses =
                    'bg-emerald-400 text-slate-950 border-emerald-300 font-bold';
                } else if (isSelected && !isCorrectOption) {
                  cardClasses =
                    'border-rose-400 bg-rose-500/15 text-rose-100';
                  badgeClasses =
                    'bg-rose-400 text-slate-950 border-rose-300 font-bold';
                } else {
                  cardClasses =
                    'border-slate-800 bg-slate-950/40 text-slate-500 opacity-65';
                  badgeClasses =
                    'bg-slate-900 text-slate-600 border-slate-800';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                    !isAnswered ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'
                  } ${cardClasses}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono-tech text-xs font-semibold transition ${badgeClasses}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1 text-sm font-medium leading-relaxed sm:text-[15px]">
                    {option}
                  </span>
                  {isAnswered && isCorrectOption && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explorer Field Note Feedback */}
          {isAnswered ? (
            <div
              className={`rounded-2xl border p-4 sm:p-5 space-y-4 animate-fade-slide-up ${
                selectedOption === currentQuestion.correctIndex
                  ? 'bg-emerald-950/35 border-emerald-500/40'
                  : 'bg-amber-950/30 border-amber-500/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Lightbulb
                    className={`h-5 w-5 ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'text-emerald-400'
                        : 'text-amber-400'
                    }`}
                  />
                  <span
                    className={`font-display text-sm font-bold sm:text-base ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'text-emerald-300'
                        : 'text-amber-300'
                    }`}
                  >
                    {selectedOption === currentQuestion.correctIndex
                      ? 'Spot On! Explorer Field Note:'
                      : 'Good Try! Explorer Field Note:'}
                  </span>
                </div>
                <span className="rounded-md bg-slate-900/90 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-sky-300 border border-slate-700">
                  {currentQuestion.funFactTag}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                {currentQuestion.explanation}
              </p>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-emerald-400 px-5 py-2.5 font-display text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/20 hover:brightness-110 transition cursor-pointer"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? `Next Destination (${String(currentIndex + 2).padStart(
                          2,
                          '0'
                        )}/${questions.length})`
                      : 'Complete Expedition & See Rank'}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ) : (
            <p className="text-center font-mono-tech text-[11px] text-slate-500">
              Tip: Click an option or press keys{' '}
              {currentQuestion.type === 'true-false' ? 'A–B' : 'A–D'} on your
              keyboard
            </p>
          )}
        </div>
      </main>
    </div>
  );
};
