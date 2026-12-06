import React, { useMemo, useState } from 'react';
import {
  Award,
  Check,
  Clock,
  Download,
  Edit3,
  FileDown,
  Flame,
  Globe2,
  Printer,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  CertificateData,
  CertificateTheme,
  downloadCertificatePdf,
  downloadCertificatePng,
} from '../utils/certificateGenerator';

interface CertificateCardProps {
  studentName: string;
  onNameChange: (name: string) => void;
  rankTitle: string;
  rankSubtitle: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  bestStreak: number;
  elapsedTimeText: string;
  topDomain: string;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  studentName,
  onNameChange,
  rankTitle,
  rankSubtitle,
  score,
  totalQuestions,
  percentage,
  bestStreak,
  elapsedTimeText,
  topDomain,
}) => {
  const [theme, setTheme] = useState<CertificateTheme>('ivory');
  const [isEditingName, setIsEditingName] = useState(false);
  const [downloadingType, setDownloadingType] = useState<
    'png' | 'pdf' | null
  >(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const displayName = studentName.trim() || 'World Explorer';

  const { dateText, certificateId } = useMemo(() => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const codeSuffix = String(
      (score * 137 + bestStreak * 29 + now.getDate() * 17) % 9000 + 1000
    );
    return {
      dateText: formattedDate,
      certificateId: `GQ-${now.getFullYear()}-G7-${codeSuffix}`,
    };
  }, [score, bestStreak]);

  const certData: CertificateData = {
    recipientName: displayName,
    rankTitle,
    score,
    totalQuestions,
    percentage,
    bestStreak,
    elapsedTimeText,
    topDomain,
    dateText,
    certificateId,
    theme,
  };

  const handleDownloadPng = async () => {
    try {
      setDownloadingType('png');
      await downloadCertificatePng(certData);
      setSavedNotice('PNG Certificate downloaded!');
      window.setTimeout(() => setSavedNotice(null), 2800);
    } finally {
      setDownloadingType(null);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      setDownloadingType('pdf');
      await downloadCertificatePdf(certData);
      setSavedNotice('PDF Certificate downloaded!');
      window.setTimeout(() => setSavedNotice(null), 2800);
    } finally {
      setDownloadingType(null);
    }
  };

  const isCosmic = theme === 'cosmic';

  return (
    <div className="space-y-4">
      {/* Personalization & Download Toolbar */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 rounded-2xl bg-slate-900/85 border border-slate-800 p-3.5 sm:p-4 backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Inline Name Editor */}
          {isEditingName ? (
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                maxLength={32}
                value={studentName}
                onChange={(e) => onNameChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsEditingName(false);
                }}
                placeholder="Enter name on certificate..."
                autoFocus
                className="rounded-xl bg-slate-950 px-3 py-1.5 text-xs sm:text-sm text-white placeholder-slate-500 border border-sky-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsEditingName(false)}
                className="flex items-center gap-1 rounded-xl bg-sky-400 px-2.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-300 transition cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                Save
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditingName(true)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-950/90 px-3 py-2 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-sky-400 hover:text-white transition cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5 text-sky-400" />
              <span>Name: {displayName}</span>
            </button>
          )}

          {/* Theme Switcher */}
          <div className="flex items-center gap-1 rounded-xl bg-slate-950/90 p-1 border border-slate-800">
            <button
              type="button"
              onClick={() => setTheme('ivory')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                !isCosmic
                  ? 'bg-amber-300 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              B • Royal Ivory
            </button>
            <button
              type="button"
              onClick={() => setTheme('cosmic')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                isCosmic
                  ? 'bg-sky-500/25 text-sky-200 border border-sky-400/50'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              A • Midnight Atlas
            </button>
          </div>
        </div>

        {/* Download & Print Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={downloadingType !== null}
            onClick={handleDownloadPng}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400 px-3.5 py-2 font-display text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-105 transition disabled:opacity-60 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {downloadingType === 'png' ? 'Creating PNG...' : 'Download PNG'}
          </button>

          <button
            type="button"
            disabled={downloadingType !== null}
            onClick={handleDownloadPdf}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-emerald-400 px-3.5 py-2 font-display text-xs font-bold text-slate-950 shadow-lg shadow-sky-500/20 hover:brightness-105 transition disabled:opacity-60 cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5" />
            {downloadingType === 'pdf' ? 'Creating PDF...' : 'Download PDF'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 rounded-xl bg-slate-950/90 px-3 py-2 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-amber-400 hover:text-white transition cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className="no-print flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 border border-emerald-400/40 animate-fade-slide-up">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Prestigious Diploma Certificate Visual Card */}
      <section
        className={`print-certificate relative overflow-hidden rounded-3xl p-4 sm:p-7 shadow-2xl transition-colors duration-300 animate-fade-slide-up ${
          isCosmic
            ? 'bg-gradient-to-br from-[#0b1838] via-[#071026] to-[#040814] text-slate-100 border border-amber-400/50'
            : 'bg-gradient-to-br from-[#fffdf7] via-[#faf6eb] to-[#f2ead8] text-slate-900 border border-amber-600/50'
        }`}
      >
        {/* Subtle Globe Meridian Watermark */}
        <svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] ${
            isCosmic ? 'text-sky-400/[0.06]' : 'text-blue-900/[0.05]'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="200" cy="200" r="160" />
          <circle cx="200" cy="200" r="185" strokeDasharray="6 6" />
          <ellipse cx="200" cy="200" rx="60" ry="160" />
          <ellipse cx="200" cy="200" rx="115" ry="160" />
          <line x1="40" y1="200" x2="360" y2="200" />
          <line x1="62" y1="120" x2="338" y2="120" />
          <line x1="62" y1="280" x2="338" y2="280" />
          <line x1="200" y1="40" x2="200" y2="360" />
        </svg>

        {/* Inner Diploma Double Frame */}
        <div
          className={`relative rounded-2xl border-2 p-5 sm:p-8 ${
            isCosmic ? 'border-amber-400/60' : 'border-amber-600/60'
          }`}
        >
          {/* Corner Brackets */}
          {[
            'top-2 left-2 border-t-2 border-l-2',
            'top-2 right-2 border-t-2 border-r-2',
            'bottom-2 left-2 border-b-2 border-l-2',
            'bottom-2 right-2 border-b-2 border-r-2',
          ].map((pos, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`pointer-events-none absolute h-6 w-6 ${pos} ${
                isCosmic ? 'border-sky-300/70' : 'border-blue-900/50'
              }`}
            />
          ))}

          {/* Top Header */}
          <div className="text-center space-y-2.5">
            <div className="inline-flex items-center justify-center gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                  isCosmic
                    ? 'bg-sky-500/15 border-amber-400/60 text-amber-300'
                    : 'bg-amber-500/15 border-amber-600/60 text-amber-700'
                }`}
              >
                <Globe2 className="h-5 w-5" />
              </div>
            </div>

            <p
              className={`font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] ${
                isCosmic ? 'text-sky-300' : 'text-sky-800'
              }`}
            >
              GeoQuest • Grade 7 World Geography Expedition
            </p>

            <h1
              className={`font-serif-cert text-3xl font-bold tracking-tight sm:text-5xl ${
                isCosmic ? 'text-white' : 'text-slate-900'
              }`}
            >
              Certificate of Achievement
            </h1>

            <div className="pt-1">
              <span
                className={`inline-block rounded-full px-4 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider border ${
                  isCosmic
                    ? 'bg-sky-500/15 border-sky-400/40 text-sky-200'
                    : 'bg-sky-900/10 border-sky-800/25 text-sky-900'
                }`}
              >
                Planet Earth: Day &amp; Night • 20-Question Mastery Edition
              </span>
            </div>
          </div>

          {/* Recipient Block */}
          <div className="mt-6 sm:mt-7 text-center space-y-2">
            <p
              className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
                isCosmic ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              This Official Certificate Is Proudly Awarded To
            </p>

            <div className="mx-auto max-w-2xl">
              <p
                className={`font-serif-cert text-3xl font-bold sm:text-5xl py-1 break-words ${
                  isCosmic ? 'text-amber-200' : 'text-slate-950'
                }`}
              >
                {displayName}
              </p>
              <div
                className={`mx-auto mt-1 h-0.5 w-64 sm:w-96 rounded-full ${
                  isCosmic
                    ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-amber-600 to-transparent'
                }`}
              />
            </div>

            <p
              className={`mx-auto max-w-2xl pt-2 text-xs sm:text-sm leading-relaxed ${
                isCosmic ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {rankSubtitle}
            </p>

            {/* Rank Ribbon */}
            <div className="pt-2">
              <div
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 border ${
                  isCosmic
                    ? 'bg-amber-400/15 border-amber-400/50 text-amber-200'
                    : 'bg-amber-500/15 border-amber-600/50 text-amber-950'
                }`}
              >
                <Award
                  className={`h-4 w-4 ${
                    isCosmic ? 'text-amber-300' : 'text-amber-700'
                  }`}
                />
                <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Explorer Rank: {rankTitle}
                </span>
              </div>
            </div>
          </div>

          {/* 4 Metric Tiles */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: <Award className="h-4 w-4 text-amber-400" />,
                label: 'Final Score',
                value: `${score} / ${totalQuestions}`,
              },
              {
                icon: <Sparkles className="h-4 w-4 text-emerald-400" />,
                label: 'Accuracy',
                value: `${percentage}%`,
              },
              {
                icon: <Flame className="h-4 w-4 text-orange-400" />,
                label: 'Best Streak',
                value: `${bestStreak} in a row`,
              },
              {
                icon: <Target className="h-4 w-4 text-sky-400" />,
                label: 'Top Domain',
                value: topDomain,
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl p-3 border text-center space-y-1 ${
                  isCosmic
                    ? 'bg-slate-950/65 border-slate-700/70'
                    : 'bg-white/80 border-amber-700/25'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5">
                  {item.icon}
                  <span
                    className={`font-mono-tech text-[10px] font-semibold uppercase tracking-wider ${
                      isCosmic ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <p
                  className={`font-display text-sm sm:text-base font-bold leading-tight ${
                    isCosmic ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Footer: Date, Signature & Official Rosette Seal */}
          <div
            className={`mt-7 pt-5 border-t flex flex-col sm:flex-row items-center justify-between gap-6 ${
              isCosmic ? 'border-slate-700/70' : 'border-amber-700/25'
            }`}
          >
            {/* Date & ID */}
            <div className="text-center sm:text-left space-y-1">
              <p
                className={`text-sm font-semibold ${
                  isCosmic ? 'text-white' : 'text-slate-900'
                }`}
              >
                {dateText}
              </p>
              <div
                className={`flex items-center justify-center sm:justify-start gap-2 font-mono-tech text-[11px] ${
                  isCosmic ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                <Clock className="h-3 w-3" />
                <span>Time: {elapsedTimeText}</span>
                <span>•</span>
                <span>{certificateId}</span>
              </div>
            </div>

            {/* Calligraphic Signature */}
            <div className="text-center space-y-1">
              <p
                className={`font-serif-cert italic text-xl font-semibold ${
                  isCosmic ? 'text-slate-100' : 'text-slate-900'
                }`}
              >
                GeoQuest Planetary Atlas
              </p>
              <div
                className={`mx-auto h-px w-48 ${
                  isCosmic ? 'bg-amber-400/50' : 'bg-amber-700/40'
                }`}
              />
              <p
                className={`font-mono-tech text-[10px] uppercase tracking-wider ${
                  isCosmic ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Grade 7 Geography Curriculum
              </p>
            </div>

            {/* Official Foil Seal */}
            <div className="relative flex flex-col items-center">
              <div
                className={`flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 shadow-lg ${
                  isCosmic
                    ? 'bg-slate-950 border-amber-400 text-amber-200 shadow-amber-500/20'
                    : 'bg-blue-950 border-amber-500 text-amber-100 shadow-amber-700/20'
                }`}
              >
                <span className="font-mono-tech text-[8px] font-bold tracking-widest text-amber-300">
                  OFFICIAL
                </span>
                <span className="font-display text-lg font-bold leading-none text-white">
                  {percentage}%
                </span>
                <span className="font-mono-tech text-[8px] font-bold tracking-widest text-amber-300">
                  GRADE 7
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
