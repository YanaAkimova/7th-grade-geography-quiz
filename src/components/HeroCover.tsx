import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Globe2,
  MapPin,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  ArrowRight,
  BookOpen,
  X,
  Clock,
  Award,
  Layers,
  Music,
  FileDown,
} from 'lucide-react';
import { EARTH_SPACE_VIDEOS } from '../data/questions';
import { QuizMode } from '../types/quiz';
import { dataUriToBlobUrl } from '../utils/videoBlob';
import { introMusic } from '../utils/music';
import { EarthSpaceCanvas } from './EarthSpaceCanvas';
import bilingualQaPdf from '../assets/GeoQuest_Grade7_Questions_Answers_EN_RU.pdf';

interface HeroCoverProps {
  studentName: string;
  onNameChange: (name: string) => void;
  mode: QuizMode;
  onModeChange: (mode: QuizMode) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onStartQuiz: () => void;
}

export const HeroCover: React.FC<HeroCoverProps> = ({
  studentName,
  onNameChange,
  mode,
  onModeChange,
  soundEnabled,
  onToggleSound,
  musicEnabled,
  onToggleMusic,
  onStartQuiz,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [resolvedSrc, setResolvedSrc] = useState<string>('');
  const [fallbackStep, setFallbackStep] = useState<0 | 1 | 2>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [showTopicsModal, setShowTopicsModal] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicNeedsGesture, setMusicNeedsGesture] = useState(false);

  const currentVideo = EARTH_SPACE_VIDEOS[activeVideoIndex];
  const shouldPlayMusic = soundEnabled && musicEnabled;

  // Subscribe to ambient intro music status
  useEffect(() => {
    return introMusic.subscribe((playing, needsGesture) => {
      setMusicPlaying(playing);
      setMusicNeedsGesture(needsGesture);
    });
  }, []);

  // Start light ambient space music on the cover screen and unlock on first user interaction if needed
  useEffect(() => {
    if (!shouldPlayMusic) {
      introMusic.stop();
      return;
    }

    let cancelled = false;
    const tryStart = async () => {
      if (cancelled) return;
      const started = await introMusic.start();
      if (started && !cancelled) {
        removeUnlockListeners();
      }
    };

    const handleGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-skip-music-unlock="true"]')) {
        return;
      }
      void tryStart();
    };

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', handleGesture, true);
      window.removeEventListener('keydown', handleGesture, true);
    };

    window.addEventListener('pointerdown', handleGesture, true);
    window.addEventListener('keydown', handleGesture, true);
    void tryStart();

    return () => {
      cancelled = true;
      removeUnlockListeners();
      introMusic.stop();
    };
  }, [shouldPlayMusic]);

  const handleMusicButtonClick = () => {
    if (!soundEnabled) {
      onToggleSound();
      if (!musicEnabled) {
        onToggleMusic();
      }
      void introMusic.start();
      return;
    }
    if (musicEnabled && !musicPlaying) {
      void introMusic.start();
      return;
    }
    onToggleMusic();
  };

  // Resolve bundled MP4 data URI into a native Blob URL for universal browser playback
  useEffect(() => {
    setVideoVisible(false);
    setIsPlaying(false);
    setAutoplayBlocked(false);
    setFallbackStep(0);

    const { url, isBlob } = dataUriToBlobUrl(currentVideo.videoUrl);
    setResolvedSrc(url);

    return () => {
      if (isBlob) {
        URL.revokeObjectURL(url);
      }
    };
  }, [currentVideo.videoUrl]);

  const attemptPlay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    el.setAttribute('muted', '');
    el.setAttribute('playsinline', '');
    el.setAttribute('webkit-playsinline', '');

    if (!el.paused) {
      setIsPlaying(true);
      setAutoplayBlocked(false);
      setVideoVisible(true);
      return;
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
          setVideoVisible(true);
        })
        .catch((err: unknown) => {
          const name = err instanceof Error ? err.name : '';
          if (name !== 'AbortError') {
            setIsPlaying(false);
            setAutoplayBlocked(true);
          }
        });
    }
  };

  useEffect(() => {
    if (!resolvedSrc) return;
    attemptPlay();
  }, [resolvedSrc]);

  const handleVideoError = () => {
    if (fallbackStep === 0 && resolvedSrc !== currentVideo.videoUrl) {
      setFallbackStep(1);
      setResolvedSrc(currentVideo.videoUrl);
    } else if (fallbackStep < 2 && currentVideo.fallbackUrl) {
      setFallbackStep(2);
      setResolvedSrc(currentVideo.fallbackUrl);
    } else {
      setVideoVisible(false);
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.defaultMuted = true;
      el.muted = true;
      el.play()
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
          setVideoVisible(true);
        })
        .catch(() => {
          setAutoplayBlocked(true);
        });
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleSwitchVideo = (index: number) => {
    if (index === activeVideoIndex) {
      if (videoRef.current?.paused) {
        attemptPlay();
      }
      return;
    }
    setActiveVideoIndex(index);
  };

  const handleDownloadAnswerKeyPdf = () => {
    const { url, isBlob } = dataUriToBlobUrl(bilingualQaPdf);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'GeoQuest_Grade7_Questions_Answers_EN_RU.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (isBlob) {
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#030712] flex flex-col justify-between">
      {/* Live Animated Day & Night Earth Canvas Backdrop (instant render & fallback) */}
      <EarthSpaceCanvas className="absolute inset-0 h-full w-full pointer-events-none" />

      {/* Fullscreen Planet Earth Day & Night Video */}
      {resolvedSrc && (
        <video
          ref={videoRef}
          key={resolvedSrc}
          src={resolvedSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={attemptPlay}
          onCanPlay={attemptPlay}
          onPlaying={() => {
            setIsPlaying(true);
            setVideoVisible(true);
            setAutoplayBlocked(false);
          }}
          onPause={() => setIsPlaying(false)}
          onError={handleVideoError}
          className={`absolute inset-0 h-full w-full object-cover object-center scale-[1.02] transition-opacity duration-700 ${
            videoVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Atmospheric Contrast Scrims — keeps Earth Day/Night glowing on the right while keeping text crisp */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040814]/92 via-[#040814]/64 to-[#040814]/15" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040814] via-transparent to-[#040814]/60" />

      {/* Top Navigation / Telemetry Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 border border-sky-400/40 backdrop-blur-md shadow-lg shadow-sky-500/10">
            <Globe2 className="h-5 w-5 text-sky-300" />
          </div>
          <div>
            <span className="font-display text-sm font-bold tracking-wider text-white uppercase sm:text-base">
              GeoQuest
            </span>
            <span className="ml-2 rounded-md bg-amber-400/20 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-amber-300 border border-amber-400/30">
              GRADE 7
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            data-skip-music-unlock="true"
            onClick={handleMusicButtonClick}
            aria-label={musicPlaying ? 'Pause intro music' : 'Play intro music'}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium border backdrop-blur-md transition cursor-pointer ${
              musicPlaying
                ? 'bg-sky-500/20 text-sky-100 border-sky-400/50 hover:bg-sky-500/30'
                : shouldPlayMusic && musicNeedsGesture
                ? 'bg-amber-400/20 text-amber-200 border-amber-400/50 hover:bg-amber-400/30 animate-pulse'
                : 'bg-slate-900/70 text-slate-400 border-slate-700/80 hover:border-sky-400/60 hover:text-white'
            }`}
          >
            {musicPlaying ? (
              <span className="flex items-end gap-0.5 h-3.5 w-3.5 justify-center" aria-hidden="true">
                <span className="w-0.5 h-3 bg-sky-300 rounded-full animate-eq-1" />
                <span className="w-0.5 h-3.5 bg-amber-300 rounded-full animate-eq-2" />
                <span className="w-0.5 h-2.5 bg-emerald-300 rounded-full animate-eq-3" />
              </span>
            ) : (
              <Music className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {musicPlaying
                ? 'Music On'
                : shouldPlayMusic && musicNeedsGesture
                ? 'Play Music'
                : 'Music Off'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowTopicsModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 border border-slate-700/80 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden sm:inline">20 Topics Inside</span>
            <span className="sm:hidden">Topics</span>
          </button>

          <button
            type="button"
            data-skip-music-unlock="true"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 border border-slate-700/80 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-slate-400" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Sound On' : 'Muted'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Hero Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-8 sm:px-8 sm:py-12">
        <div className="max-w-2xl space-y-6">
          {/* Live Orbital Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full bg-slate-900/75 px-3.5 py-1.5 border border-sky-400/30 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
            </span>
            <span className="font-mono-tech text-xs font-medium tracking-wide text-sky-200">
              ORBITAL VIEW • PLANET EARTH DAY &amp; NIGHT
            </span>
          </div>

          {/* Main Display Headline */}
          <div className="space-y-3">
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Explore Our{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-amber-300 bg-clip-text text-transparent">
                Living Planet
              </span>
            </h1>
            <p className="text-base leading-relaxed text-slate-200/95 sm:text-lg max-w-xl">
              An exciting 20-question English geography expedition built for
              Grade 7 explorers. Discover how Earth’s rotation creates day and
              night, climb tectonic peaks, dive into ocean trenches, and decode
              world maps!
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700/70 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              20 Interactive Questions
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700/70 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              Fun &ldquo;Did You Know?&rdquo; Field Notes
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700/70 backdrop-blur-sm">
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
              Maps, Photos &amp; Diagrams
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700/70 backdrop-blur-sm">
              <Award className="h-3.5 w-3.5 text-violet-400" />
              Explorer Certificate
            </div>
          </div>

          {/* Launch Control Panel */}
          <div className="rounded-2xl bg-slate-950/75 p-4 sm:p-5 border border-slate-700/80 backdrop-blur-xl shadow-2xl space-y-4 max-w-xl">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="explorer-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Explorer Name (Optional)
                </label>
                <input
                  id="explorer-name"
                  type="text"
                  maxLength={28}
                  value={studentName}
                  onChange={(e) => onNameChange(e.target.value)}
                  placeholder="e.g. Alex, Maya, Sam..."
                  className="w-full rounded-xl bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 border border-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Expedition Pace
                </span>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-900/90 p-1 border border-slate-700">
                  <button
                    type="button"
                    onClick={() => onModeChange('explorer')}
                    className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      mode === 'explorer'
                        ? 'bg-sky-500 text-slate-950 shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Relaxed
                  </button>
                  <button
                    type="button"
                    onClick={() => onModeChange('navigator')}
                    className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      mode === 'navigator'
                        ? 'bg-amber-400 text-slate-950 shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Timed
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              data-skip-music-unlock="true"
              onClick={onStartQuiz}
              className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 px-6 py-3.5 font-display text-base font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
            >
              <span>Launch Expedition (20 Questions)</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Tap-to-play prompt if browser strictly blocked autoplay */}
          {autoplayBlocked && !isPlaying && (
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500/20 px-4 py-2 text-xs font-semibold text-sky-200 border border-sky-400/50 backdrop-blur-md hover:bg-sky-500/30 transition cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Play Earth Day &amp; Night Video
            </button>
          )}
        </div>
      </main>

      {/* Bottom Orbital Video Controls Bar */}
      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mr-1">
            Orbital Feed:
          </span>
          {EARTH_SPACE_VIDEOS.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => handleSwitchVideo(idx)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition backdrop-blur-md border cursor-pointer ${
                activeVideoIndex === idx
                  ? 'bg-sky-500/25 text-sky-200 border-sky-400/60'
                  : 'bg-slate-900/65 text-slate-400 border-slate-700/70 hover:text-slate-200'
              }`}
            >
              {vid.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            className="flex items-center gap-1 rounded-lg bg-slate-900/65 px-2.5 py-1.5 text-xs font-medium text-slate-300 border border-slate-700/70 backdrop-blur-md hover:text-white transition cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Play</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-skip-music-unlock="true"
            onClick={handleDownloadAnswerKeyPdf}
            title="Download all 20 questions & correct answers as a bilingual PDF"
            className="flex items-center gap-1.5 rounded-lg bg-amber-400/15 px-2.5 py-1.5 text-xs font-semibold text-amber-200 border border-amber-400/40 backdrop-blur-md hover:bg-amber-400/25 transition cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Questions &amp; Answers PDF (EN / RU)</span>
          </button>
          <p className="font-mono-tech text-[11px] text-slate-400">
            {currentVideo.description} • Grade 7 Curriculum
          </p>
        </div>
      </footer>

      {/* Curriculum Topics Modal */}
      {showTopicsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="topics-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl space-y-4 animate-fade-slide-up">
            <div className="flex items-center justify-between">
              <h2
                id="topics-modal-title"
                className="font-display text-xl font-bold text-white"
              >
                What You’ll Explore in 20 Questions
              </h2>
              <button
                type="button"
                onClick={() => setShowTopicsModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Close topics dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-slate-300">
              Every question includes a visual map, photograph, or science
              diagram plus an instant Explorer Field Note after you answer!
            </p>
            <div className="space-y-2.5">
              {[
                {
                  title: 'Planet Earth, Time & Map Skills',
                  desc: 'Day & Night Terminator, Four Hemispheres, International Date Line, and Map Scale math.',
                  badge: '4 Questions',
                  color: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
                },
                {
                  title: 'Landforms & Tectonics',
                  desc: 'Himalayas collision, Pacific Ring of Fire volcanoes, and the 7,000-km Andes spine.',
                  badge: '3 Questions',
                  color: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
                },
                {
                  title: 'Oceans, Rivers & Water Wonders',
                  desc: 'Mariana Trench, Amazon River, Great Barrier Reef, Gulf Stream, and the Dead Sea.',
                  badge: '5 Questions',
                  color: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
                },
                {
                  title: 'Climate, Weather & Biomes',
                  desc: 'Earth’s 23.5° tilt & seasons, Rain Shadows, Deserts (Sahara & Antarctica), Aurora, and Taiga.',
                  badge: '5 Questions',
                  color: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
                },
                {
                  title: 'World Regions & Treaties',
                  desc: 'Transcontinental Istanbul, Indonesia’s 17,000+ islands, and the Antarctic Science Treaty.',
                  badge: '3 Questions',
                  color: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-slate-950/60 p-3 border border-slate-800 flex items-start justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono-tech text-[11px] font-semibold border ${item.color}`}
                  >
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              data-skip-music-unlock="true"
              onClick={() => {
                setShowTopicsModal(false);
                onStartQuiz();
              }}
              className="w-full rounded-xl bg-sky-400 py-2.5 font-display text-sm font-bold text-slate-950 hover:bg-sky-300 transition cursor-pointer"
            >
              Start Quiz Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
