import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Download,
  Edit3,
  ImagePlus,
  Lightbulb,
  X,
} from 'lucide-react';
import {
  ATMOSPHERE_OPTIONS,
  EMOTION_OPTIONS,
  GENTLE_PROMPTS,
  PRESET_SCENE_IMAGES,
} from '../data/presets';
import { AtmosphereCue, DiaryEntry, EmotionTone } from '../types/diary';
import { downloadKeepsakeCard } from '../utils/cardExporter';
import {
  compressImageFile,
  generateLiteraryReflection,
} from '../utils/reflectionEngine';
import { ResilientImage } from './ResilientImage';

interface WriteViewProps {
  initialDate: string;
  editingEntry: DiaryEntry | null;
  recentEntries: DiaryEntry[];
  emotion: EmotionTone;
  atmosphere: AtmosphereCue;
  companionSceneUrl: string;
  onEmotionChange: (emotion: EmotionTone) => void;
  onAtmosphereChange: (atmosphere: AtmosphereCue) => void;
  onSaveEntry: (entry: DiaryEntry, isEdit: boolean) => void;
  onCancelEdit: () => void;
  onToggleBookmark: (id: string) => void;
  onSelectEntry: (entry: DiaryEntry) => void;
  onOpenArchive: () => void;
}

function formatKoreanWeekday(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  return days[d.getDay()] ?? '';
}

export function WriteView({
  initialDate,
  editingEntry,
  recentEntries,
  emotion,
  atmosphere,
  companionSceneUrl,
  onEmotionChange,
  onAtmosphereChange,
  onSaveEntry,
  onCancelEdit,
  onToggleBookmark,
  onSelectEntry,
  onOpenArchive,
}: WriteViewProps) {
  const [date, setDate] = useState(initialDate);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [promptIndex, setPromptIndex] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [savedKeepsake, setSavedKeepsake] = useState<DiaryEntry | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingEntry) {
      setDate(editingEntry.date);
      setTitle(editingEntry.title);
      setContent(editingEntry.content);
      setImageUrl(editingEntry.imageUrl);
      setErrorMsg(null);
      setSavedKeepsake(null);
    } else {
      setDate(initialDate);
    }
  }, [editingEntry, initialDate]);

  useEffect(() => {
    if (!savedKeepsake) return;
    const updated = recentEntries.find((item) => item.id === savedKeepsake.id);
    if (updated && updated.bookmarked !== savedKeepsake.bookmarked) {
      setSavedKeepsake(updated);
    }
  }, [recentEntries, savedKeepsake]);

  const activeEmotionMeta =
    EMOTION_OPTIONS.find((item) => item.value === emotion) ?? EMOTION_OPTIONS[0];

  const handleCyclePrompt = () => {
    setPromptIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GENTLE_PROMPTS.length
    );
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setIsUploading(true);
    try {
      const compressed = await compressImageFile(file);
      setImageUrl(compressed);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : '사진을 불러오지 못했습니다.'
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setErrorMsg('오늘의 감동을 떠올릴 수 있는 짧은 제목을 적어 주세요.');
      return;
    }
    if (!trimmedContent) {
      setErrorMsg('마음을 움직였던 오늘의 장면을 한 줄 이상 적어 주세요.');
      return;
    }

    setErrorMsg(null);
    const nowIso = new Date().toISOString();
    const reflection = generateLiteraryReflection(
      trimmedTitle,
      trimmedContent,
      emotion,
      atmosphere
    );

    const entry: DiaryEntry = editingEntry
      ? {
          ...editingEntry,
          date,
          title: trimmedTitle,
          content: trimmedContent,
          emotion,
          atmosphere,
          imageUrl,
          reflection,
          updatedAt: nowIso,
        }
      : {
          id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          date,
          title: trimmedTitle,
          content: trimmedContent,
          emotion,
          atmosphere,
          imageUrl,
          bookmarked: false,
          reflection,
          createdAt: nowIso,
          updatedAt: nowIso,
        };

    onSaveEntry(entry, Boolean(editingEntry));
    setSavedKeepsake(entry);

    if (!editingEntry) {
      setTitle('');
      setContent('');
      setImageUrl(undefined);
      setPromptIndex(null);
    }
  };

  const handleStartFresh = () => {
    setSavedKeepsake(null);
    setTitle('');
    setContent('');
    setImageUrl(undefined);
    setErrorMsg(null);
    setPromptIndex(null);
    if (editingEntry) onCancelEdit();
  };

  const handleDownloadCard = async () => {
    if (!savedKeepsake) return;
    setIsExporting(true);
    try {
      await downloadKeepsakeCard(savedKeepsake);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Manuscript Writing Desk */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors duration-500"
        >
          <div className="space-y-6">
            {/* Date & Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-3">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-label="일기 날짜"
                  className="font-mono-tabular text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg px-3 py-1.5 focus:outline-none focus:border-[var(--accent-ink)]"
                />
                <span className="text-xs text-[var(--text-secondary)]">
                  {formatKoreanWeekday(date)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCyclePrompt}
                className="text-xs font-medium text-[var(--accent-ink)] flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg hover:bg-[var(--bg-surface-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>질문 꺼내 보기</span>
              </button>
            </div>

            <div>
              <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight text-balance">
                {editingEntry
                  ? '간직한 기억 다듬기'
                  : '오늘, 마음을 움직인 순간'}
              </h1>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                거창한 일이 아니어도 좋습니다. 하루 중 문득 따뜻했거나 오래 남았던 한 장면을 천천히 적어 보세요.
              </p>
            </div>

            {/* Optional Gentle Prompt Box */}
            {promptIndex !== null && (
              <div className="bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl p-4 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-medium text-[var(--accent-ink)]">
                    오늘의 회상 질문
                  </span>
                  <p className="font-serif-editorial text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed">
                    {GENTLE_PROMPTS[promptIndex]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPromptIndex(null)}
                  className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-md cursor-pointer shrink-0"
                  aria-label="질문 닫기"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Title & Prose Body */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="diary-title"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  이 순간의 제목
                </label>
                <input
                  id="diary-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={80}
                  placeholder="예: 퇴근길 횡단보도에서 만난 뜻밖의 친절"
                  className="w-full font-serif-editorial text-lg font-bold text-[var(--text-primary)] placeholder:text-[var(--text-muted)] placeholder:font-normal bg-[var(--bg-surface-muted)]/60 border border-[var(--border-subtle)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--accent-ink)] focus:bg-[var(--bg-surface)] transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="diary-content"
                    className="text-xs font-medium text-[var(--text-secondary)]"
                  >
                    오늘의 이야기
                  </label>
                  <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                    {content.length}자
                  </span>
                </div>
                <textarea
                  id="diary-content"
                  rows={7}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="누군가의 다정한 말 한마디, 잠시 걸음을 멈추게 한 하늘빛, 혹은 스스로에게 고마웠던 순간을 자유롭게 적어 주세요."
                  className="w-full font-serif-editorial text-[15px] sm:text-base leading-[1.85] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] bg-[var(--bg-surface-muted)]/60 border border-[var(--border-subtle)] rounded-xl px-4 py-3.5 resize-y min-h-[190px] focus:outline-none focus:border-[var(--accent-ink)] focus:bg-[var(--bg-surface)] transition-colors"
                />
              </div>
            </div>

            {/* Emotion Selector */}
            <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  오늘의 마음결 (선택 시 배경 분위기 전환)
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {activeEmotionMeta.description}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {EMOTION_OPTIONS.map((item) => {
                  const selected = emotion === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => onEmotionChange(item.value)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                        selected
                          ? 'bg-[var(--accent-bg)] text-[var(--accent-text)] border-[var(--accent-bg)]'
                          : 'bg-[var(--bg-surface-muted)]/70 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.value}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Atmosphere Selector */}
            <div className="space-y-2.5">
              <span className="block text-xs font-medium text-[var(--text-secondary)]">
                그때의 공기 (선택 시 시간대 배경 전환)
              </span>
              <div className="flex flex-wrap gap-2">
                {ATMOSPHERE_OPTIONS.map((item) => {
                  const selected = atmosphere === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onAtmosphereChange(item)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                        selected
                          ? 'bg-[var(--secondary-active-bg)] text-[var(--secondary-active-text)] border-[var(--secondary-active-bg)]'
                          : 'bg-[var(--bg-surface-muted)]/70 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Scene Photo */}
            <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  장면의 사진 (선택)
                </span>
                {imageUrl && (
                  <button
                    type="button"
                    onClick={() => setImageUrl(undefined)}
                    className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    사진 비우기
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>{isUploading ? '불러오는 중...' : '내 사진 올리기'}</span>
                </button>

                {PRESET_SCENE_IMAGES.map((scene) => {
                  const selected = imageUrl === scene.url;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() =>
                        setImageUrl(selected ? undefined : scene.url)
                      }
                      className={`px-3 py-2 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                        selected
                          ? 'bg-[var(--secondary-active-bg)] text-[var(--secondary-active-text)] border-[var(--secondary-active-bg)] font-medium'
                          : 'bg-[var(--bg-surface-muted)]/70 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {scene.label}
                    </button>
                  );
                })}
              </div>

              {imageUrl && (
                <div className="aspect-[16/9] max-h-48 w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]">
                  <ResilientImage
                    src={imageUrl}
                    alt="선택한 장면 사진"
                    fallbackTitle="장면 사진"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Error & Submit Row */}
          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
            {errorMsg && (
              <p
                role="alert"
                className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
              >
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3">
              {editingEntry && (
                <button
                  type="button"
                  onClick={onCancelEdit}
                  className="px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  수정 취소
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-medium text-[var(--accent-text)] bg-[var(--accent-bg)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                {editingEntry ? '수정 내용 저장하기' : '오늘의 감동 간직하기'}
              </button>
            </div>
          </div>
        </form>

        {/* Right Column: Live Companion OR Saved Keepsake Letter */}
        <aside className="lg:col-span-5 flex flex-col">
          {savedKeepsake ? (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6 transition-colors duration-500">
              <div className="space-y-6">
                {/* Explicit Confirmation */}
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl text-xs font-medium text-[var(--text-primary)]">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 shrink-0 text-[var(--accent-ink)]" />
                    <span>오늘의 감동이 한 장의 기록으로 남았습니다</span>
                  </span>
                </div>

                {/* Metadata + Stamp */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] truncate">
                    <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                      {savedKeepsake.date.replace(/-/g, '.')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{savedKeepsake.emotion}</span>
                    <span aria-hidden="true">·</span>
                    <span>{savedKeepsake.atmosphere}</span>
                  </div>
                  <div
                    className="shrink-0 border border-[var(--accent-ink)] px-2 py-0.5 text-[11px] font-serif-editorial font-bold text-[var(--accent-ink)] tracking-widest select-none"
                    aria-hidden="true"
                  >
                    여운
                  </div>
                </div>

                {savedKeepsake.imageUrl && (
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[var(--bg-surface-muted)]">
                    <ResilientImage
                      src={savedKeepsake.imageUrl}
                      alt={savedKeepsake.title}
                      fallbackTitle={savedKeepsake.title}
                    />
                  </div>
                )}

                <div className="space-y-2.5">
                  <h2 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)] leading-snug text-balance">
                    {savedKeepsake.title}
                  </h2>
                  <p className="font-serif-editorial text-sm leading-[1.8] text-[var(--text-secondary)] line-clamp-4 whitespace-pre-wrap">
                    {savedKeepsake.content}
                  </p>
                </div>

                {/* Literary Reflection Card */}
                <div className="pt-5 border-t border-[var(--border-subtle)] space-y-3.5">
                  <div className="text-xs font-semibold text-[var(--accent-ink)]">
                    오늘의 마음 답장 · {savedKeepsake.reflection.themeLabel}
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {savedKeepsake.reflection.openingNote}
                  </p>
                  <blockquote className="p-4 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl">
                    <p className="font-serif-editorial text-[15px] text-[var(--text-primary)] leading-relaxed">
                      “{savedKeepsake.reflection.poeticQuote}”
                    </p>
                    <footer className="mt-1.5 text-xs text-[var(--text-muted)]">
                      — {savedKeepsake.reflection.quoteAuthor}
                    </footer>
                  </blockquote>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {savedKeepsake.reflection.closingWish}
                  </p>
                </div>
              </div>

              {/* Keepsake Actions */}
              <div className="pt-5 border-t border-[var(--border-subtle)] space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadCard}
                    disabled={isExporting}
                    className="px-3.5 py-2.5 text-xs font-medium text-[var(--accent-text)] bg-[var(--accent-bg)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[42px] disabled:opacity-60"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isExporting ? '저장 중...' : '기억 카드 저장'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(savedKeepsake.id)}
                    className={`px-3.5 py-2.5 text-xs font-medium rounded-xl border transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer min-h-[42px] ${
                      savedKeepsake.bookmarked
                        ? 'bg-[var(--secondary-active-bg)] text-[var(--secondary-active-text)] border-[var(--secondary-active-bg)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>
                      {savedKeepsake.bookmarked ? '간직한 기억' : '간직하기'}
                    </span>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={onOpenArchive}
                    className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline-offset-4 hover:underline cursor-pointer py-1"
                  >
                    감동의 서랍에서 모두 보기
                  </button>
                  <button
                    type="button"
                    onClick={handleStartFresh}
                    className="text-xs font-medium text-[var(--accent-ink)] flex items-center gap-1 cursor-pointer py-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>새 일기 쓰기</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden flex-1 flex flex-col justify-between transition-colors duration-500">
              <div>
                <div className="aspect-[4/3] w-full bg-[var(--bg-surface-muted)]">
                  <ResilientImage
                    src={imageUrl ?? companionSceneUrl}
                    alt={`${atmosphere} 분위기의 감성 풍경`}
                    fallbackTitle={atmosphere}
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] truncate">
                      <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                        {date.replace(/-/g, '.')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{emotion}</span>
                      <span aria-hidden="true">·</span>
                      <span>{atmosphere}</span>
                    </div>
                    <div
                      className="border border-[var(--accent-ink)] px-2 py-0.5 text-[11px] font-serif-editorial font-bold text-[var(--accent-ink)] tracking-widest select-none shrink-0"
                      aria-hidden="true"
                    >
                      여운
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
                      선택한 단어에 맞춰 일기장의 결이 바뀝니다
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      지금 선택하신 <strong className="font-medium text-[var(--text-primary)]">{emotion}</strong>과 <strong className="font-medium text-[var(--text-primary)]">{atmosphere}</strong> 분위기에 맞춰 배경이 물들었습니다. 이야기를 저장하면 맞춤 마음 답장이 도착합니다.
                    </p>
                  </div>
                </div>
              </div>

              {recentEntries.length > 0 && (
                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      최근 간직한 순간
                    </span>
                    <button
                      type="button"
                      onClick={onOpenArchive}
                      className="text-xs text-[var(--accent-ink)] hover:underline cursor-pointer"
                    >
                      전체 보기
                    </button>
                  </div>
                  <div className="space-y-2">
                    {recentEntries.slice(0, 2).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectEntry(item)}
                        className="w-full text-left p-3 rounded-xl bg-[var(--bg-surface-muted)]/60 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                          <span className="font-mono-tabular">
                            {item.date.replace(/-/g, '.')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.emotion}</span>
                        </div>
                        <p className="mt-1 font-serif-editorial text-sm font-bold text-[var(--text-primary)] truncate">
                          {item.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
